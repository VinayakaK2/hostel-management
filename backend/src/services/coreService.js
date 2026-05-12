const bcrypt = require("bcryptjs");
const crypto = require("crypto");
const { StatusCodes } = require("http-status-codes");
const AppError = require("../errors/AppError");
const { ATTENDANCE_STATUS, GENDERS, HOSTEL_STATUS, HOSTEL_TYPES, ROLES } = require("../constants/enums");
const { signAccessToken, signRefreshToken, verifyRefreshToken } = require("../utils/tokens");
const { Admin, Attendance, Hostel, RefreshToken, Student, StudyObservation, Warden } = require("../models");

function hashToken(token) {
  return crypto.createHash("sha256").update(token).digest("hex");
}

async function authenticate({ email, password, role }) {
  const Model = role === ROLES.ADMIN ? Admin : Warden;
  const user = await Model.findOne({ email, isActive: true }).select("+password");
  if (!user || !(await bcrypt.compare(password, user.password))) {
    throw new AppError("Invalid credentials", StatusCodes.UNAUTHORIZED);
  }
  const payload = { userId: user.id, role: user.role, assignedHostel: user.assignedHostel || null };
  const accessToken = signAccessToken(payload);
  const refreshToken = signRefreshToken({ userId: user.id, role: user.role });
  await RefreshToken.create({
    userId: user.id,
    role: user.role,
    tokenHash: hashToken(refreshToken),
    expiresAt: new Date(Date.now() + 7 * 86400000),
  });
  return { accessToken, refreshToken, user: payload };
}

async function rotateRefreshToken(refreshToken) {
  const payload = verifyRefreshToken(refreshToken);
  const tokenDoc = await RefreshToken.findOne({
    userId: payload.userId,
    role: payload.role,
    tokenHash: hashToken(refreshToken),
    revokedAt: null,
  });
  if (!tokenDoc) throw new AppError("Invalid refresh token", StatusCodes.UNAUTHORIZED);
  tokenDoc.revokedAt = new Date();
  await tokenDoc.save();
  const accessToken = signAccessToken(payload);
  const newRefreshToken = signRefreshToken({ userId: payload.userId, role: payload.role });
  await RefreshToken.create({
    userId: payload.userId,
    role: payload.role,
    tokenHash: hashToken(newRefreshToken),
    expiresAt: new Date(Date.now() + 7 * 86400000),
  });
  return { accessToken, refreshToken: newRefreshToken };
}

async function logout(refreshToken) {
  await RefreshToken.updateOne({ tokenHash: hashToken(refreshToken), revokedAt: null }, { revokedAt: new Date() });
}

async function createStudent(data) {
  const hostel = await Hostel.findById(data.assignedHostel);
  if (!hostel || !hostel.isActive) throw new AppError("Hostel unavailable", StatusCodes.BAD_REQUEST);
  if ([HOSTEL_STATUS.FULL, HOSTEL_STATUS.INACTIVE].includes(hostel.status)) {
    throw new AppError("Cannot assign student to full or inactive hostel", StatusCodes.BAD_REQUEST);
  }
  if (data.gender === GENDERS.MALE && hostel.hostelType !== HOSTEL_TYPES.BOYS) {
    throw new AppError("Male students can only be assigned to boys hostel", StatusCodes.BAD_REQUEST);
  }
  if (data.gender === GENDERS.FEMALE && hostel.hostelType !== HOSTEL_TYPES.GIRLS) {
    throw new AppError("Female students can only be assigned to girls hostel", StatusCodes.BAD_REQUEST);
  }
  return Student.create(data);
}

function isWardenCompatible(hostelType, wardenGender) {
  if (wardenGender === GENDERS.OTHER) return true;
  if (hostelType === HOSTEL_TYPES.BOYS) return wardenGender === GENDERS.MALE;
  if (hostelType === HOSTEL_TYPES.GIRLS) return wardenGender === GENDERS.FEMALE;
  return false;
}

async function getOccupancy(hostelId) {
  const occupied = await Student.countDocuments({ assignedHostel: hostelId, status: "ACTIVE" });
  return occupied;
}

async function assignWarden(hostelId, wardenId) {
  const hostel = await Hostel.findById(hostelId);
  if (!hostel) throw new AppError("Hostel not found", StatusCodes.NOT_FOUND);

  if (!wardenId) {
    if (hostel.assignedWarden) {
      await Warden.findByIdAndUpdate(hostel.assignedWarden, { assignedHostel: null });
    }
    hostel.assignedWarden = null;
    await hostel.save();
    return hostel;
  }

  const warden = await Warden.findById(wardenId);
  if (!warden || !warden.isActive) throw new AppError("Warden unavailable", StatusCodes.BAD_REQUEST);
  if (!isWardenCompatible(hostel.hostelType, warden.gender)) {
    throw new AppError("Warden gender not compatible with hostel type", StatusCodes.BAD_REQUEST);
  }

  if (warden.assignedHostel && String(warden.assignedHostel) !== String(hostel.id)) {
    throw new AppError("Warden already assigned to another hostel", StatusCodes.CONFLICT);
  }

  if (hostel.assignedWarden && String(hostel.assignedWarden) !== String(warden.id)) {
    await Warden.findByIdAndUpdate(hostel.assignedWarden, { assignedHostel: null });
  }

  hostel.assignedWarden = warden.id;
  await hostel.save();
  warden.assignedHostel = hostel.id;
  await warden.save();
  return hostel;
}

async function createHostel(data) {
  const created = await Hostel.create({
    ...data,
    isActive: data.status ? data.status !== HOSTEL_STATUS.INACTIVE : true,
  });
  if (data.assignedWarden) {
    await assignWarden(created.id, data.assignedWarden);
  }
  return Hostel.findById(created.id).populate("assignedWarden", "fullName email phone gender");
}

async function updateHostel(hostelId, payload) {
  const hostel = await Hostel.findById(hostelId);
  if (!hostel) throw new AppError("Hostel not found", StatusCodes.NOT_FOUND);

  if (payload.capacity !== undefined) {
    const occupied = await getOccupancy(hostel.id);
    if (payload.capacity < occupied) {
      throw new AppError("Capacity cannot be below current occupancy", StatusCodes.BAD_REQUEST);
    }
  }

  Object.assign(hostel, payload);
  hostel.isActive = hostel.status !== HOSTEL_STATUS.INACTIVE;
  await hostel.save();
  return Hostel.findById(hostel.id).populate("assignedWarden", "fullName email phone gender");
}

async function getHostelsForAdmin(filters = {}) {
  const query = {};
  if (filters.hostelType) query.hostelType = filters.hostelType;
  if (filters.status) query.status = filters.status;
  if (filters.search) query.hostelName = { $regex: filters.search, $options: "i" };
  if (filters.wardenId) query.assignedWarden = filters.wardenId;

  const hostels = await Hostel.find(query).populate("assignedWarden", "fullName email phone gender");
  const enhanced = await Promise.all(
    hostels.map(async (hostel) => {
      const occupancy = await getOccupancy(hostel.id);
      const occupancyPct = hostel.capacity ? Math.round((occupancy / hostel.capacity) * 100) : 0;
      return {
        ...hostel.toObject(),
        occupancy,
        occupancyPct,
        availableSlots: Math.max(hostel.capacity - occupancy, 0),
      };
    })
  );
  return enhanced;
}

async function getHostelDetails(hostelId) {
  const hostel = await Hostel.findById(hostelId).populate("assignedWarden", "fullName email phone gender isActive");
  if (!hostel) throw new AppError("Hostel not found", StatusCodes.NOT_FOUND);

  const students = await Student.find({ assignedHostel: hostelId });
  const totalStudents = students.length;
  const leaveCount = students.filter((s) => s.status === "INACTIVE").length;
  const maleCount = students.filter((s) => s.gender === GENDERS.MALE).length;
  const femaleCount = students.filter((s) => s.gender === GENDERS.FEMALE).length;
  const occupancy = students.filter((s) => s.status === "ACTIVE").length;
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const attendanceRows = await Attendance.find({ hostelId, date: { $gte: today } });
  const absentCount = attendanceRows.filter((a) => a.status === ATTENDANCE_STATUS.ABSENT).length;
  const leaveToday = attendanceRows.filter((a) => a.status === ATTENDANCE_STATUS.LEAVE).length;
  const attendancePct = totalStudents ? Math.round(((totalStudents - absentCount - leaveToday) / totalStudents) * 100) : 0;

  return {
    ...hostel.toObject(),
    occupancy,
    summary: { totalStudents, maleCount, femaleCount, leaveCount },
    attendanceSnapshot: { percentage: attendancePct, absentCount, leaveCount: leaveToday },
    recentActivities: [
      { text: "Attendance marked for today", at: new Date() },
      { text: "Hostel details viewed by admin", at: new Date() },
    ],
  };
}

async function getHostelAnalytics() {
  const hostels = await getHostelsForAdmin({});
  const totalCapacity = hostels.reduce((sum, h) => sum + h.capacity, 0);
  const totalOccupancy = hostels.reduce((sum, h) => sum + h.occupancy, 0);
  return {
    totalHostels: hostels.length,
    boysHostels: hostels.filter((h) => h.hostelType === HOSTEL_TYPES.BOYS).length,
    girlsHostels: hostels.filter((h) => h.hostelType === HOSTEL_TYPES.GIRLS).length,
    totalCapacity,
    currentOccupancy: totalOccupancy,
    nearCapacity: hostels.filter((h) => h.occupancyPct >= 90).length,
  };
}

function getScopeFilter(user, hostelField = "assignedHostel") {
  if (user.role === ROLES.ADMIN) return {};
  return { [hostelField]: user.assignedHostel };
}

async function ensureWardenScoped(user, hostelId) {
  if (user.role === ROLES.WARDEN && String(user.assignedHostel) !== String(hostelId)) {
    throw new AppError("Warden cannot access another hostel", StatusCodes.FORBIDDEN);
  }
}

async function markAttendance(user, data) {
  await ensureWardenScoped(user, data.hostelId);
  const student = await Student.findById(data.studentId);
  if (!student) throw new AppError("Student not found", StatusCodes.NOT_FOUND);
  if (String(student.assignedHostel) !== String(data.hostelId)) {
    throw new AppError("Student does not belong to hostel", StatusCodes.BAD_REQUEST);
  }
  if (data.status === ATTENDANCE_STATUS.LEAVE && !data.leaveReason) {
    throw new AppError("Leave reason is required", StatusCodes.BAD_REQUEST);
  }
  if (data.status !== ATTENDANCE_STATUS.LEAVE) data.leaveReason = null;
  try {
    return await Attendance.create({
      ...data,
      markedBy: user.userId,
      markedByModel: user.role === ROLES.ADMIN ? "Admin" : "Warden",
    });
  } catch (error) {
    if (error.code === 11000) throw new AppError("Attendance already marked for student on this date", StatusCodes.CONFLICT);
    throw error;
  }
}

async function createObservation(user, data) {
  const student = await Student.findById(data.studentId);
  if (!student) throw new AppError("Student not found", StatusCodes.NOT_FOUND);
  await ensureWardenScoped(user, student.assignedHostel);
  return StudyObservation.create({
    ...data,
    createdBy: user.userId,
    createdByModel: user.role === ROLES.ADMIN ? "Admin" : "Warden",
  });
}

module.exports = {
  authenticate,
  rotateRefreshToken,
  logout,
  createStudent,
  createHostel,
  updateHostel,
  assignWarden,
  getHostelsForAdmin,
  getHostelDetails,
  getHostelAnalytics,
  getScopeFilter,
  markAttendance,
  createObservation,
};
