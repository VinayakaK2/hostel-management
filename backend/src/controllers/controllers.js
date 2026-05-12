const { StatusCodes } = require("http-status-codes");
const { successResponse } = require("../utils/apiResponse");
const asyncHandler = require("../utils/asyncHandler");
const { Admin, Attendance, Hostel, Student, StudyObservation, Warden } = require("../models");
const {
  authenticate, createObservation, createStudent, getScopeFilter, logout, markAttendance, rotateRefreshToken,
  createHostel: createHostelService, updateHostel: updateHostelService, assignWarden, getHostelsForAdmin, getHostelDetails, getHostelAnalytics,
} = require("../services/coreService");

const login = asyncHandler(async (req, res) => {
  const result = await authenticate(req.validated.body);
  successResponse(res, StatusCodes.OK, "Login successful", result);
});

const refresh = asyncHandler(async (req, res) => {
  const token = req.body.refreshToken;
  const result = await rotateRefreshToken(token);
  successResponse(res, StatusCodes.OK, "Token refreshed", result);
});

const logoutController = asyncHandler(async (req, res) => {
  await logout(req.body.refreshToken);
  successResponse(res, StatusCodes.OK, "Logged out");
});

const me = asyncHandler(async (req, res) => successResponse(res, StatusCodes.OK, "Profile", req.user));

const createHostel = asyncHandler(async (req, res) => {
  const created = await createHostelService(req.validated.body);
  successResponse(res, StatusCodes.CREATED, "Hostel created", created);
});
const listHostels = asyncHandler(async (req, res) => {
  if (req.user.role === "ADMIN") {
    const data = await getHostelsForAdmin(req.query);
    return successResponse(res, StatusCodes.OK, "Hostels fetched", data);
  }
  const data = await Hostel.find({ _id: req.user.assignedHostel }).populate("assignedWarden", "fullName email phone");
  successResponse(res, StatusCodes.OK, "Hostels fetched", data);
});
const updateHostel = asyncHandler(async (req, res) => {
  const updated = await updateHostelService(req.params.id, req.validated.body);
  successResponse(res, StatusCodes.OK, "Hostel updated", updated);
});
const disableHostel = asyncHandler(async (req, res) => {
  const updated = await updateHostelService(req.params.id, { status: "INACTIVE", isActive: false });
  successResponse(res, StatusCodes.OK, "Hostel disabled", updated);
});
const assignHostelWarden = asyncHandler(async (req, res) => {
  const updated = await assignWarden(req.params.id, req.validated.body.wardenId);
  successResponse(res, StatusCodes.OK, "Warden assignment updated", updated);
});
const hostelDetails = asyncHandler(async (req, res) => {
  const details = await getHostelDetails(req.params.id);
  successResponse(res, StatusCodes.OK, "Hostel details fetched", details);
});
const hostelAnalytics = asyncHandler(async (_req, res) => {
  const analytics = await getHostelAnalytics();
  successResponse(res, StatusCodes.OK, "Hostel analytics fetched", analytics);
});

const createStudentController = asyncHandler(async (req, res) => {
  const created = await createStudent(req.validated.body);
  successResponse(res, StatusCodes.CREATED, "Student created", created);
});
const listStudents = asyncHandler(async (req, res) => {
  const filter = getScopeFilter(req.user);
  const data = await Student.find(filter);
  successResponse(res, StatusCodes.OK, "Students fetched", data);
});

const createWarden = asyncHandler(async (req, res) => {
  const created = await Warden.create(req.validated.body);
  successResponse(res, StatusCodes.CREATED, "Warden created", created);
});
const listWardens = asyncHandler(async (_req, res) => {
  const data = await Warden.find();
  successResponse(res, StatusCodes.OK, "Wardens fetched", data);
});
const updateWarden = asyncHandler(async (req, res) => {
  const updated = await Warden.findByIdAndUpdate(req.params.id, req.validated.body, { new: true });
  successResponse(res, StatusCodes.OK, "Warden updated", updated);
});

const markAttendanceController = asyncHandler(async (req, res) => {
  const created = await markAttendance(req.user, req.validated.body);
  successResponse(res, StatusCodes.CREATED, "Attendance marked", created);
});
const listAttendance = asyncHandler(async (req, res) => {
  const data = await Attendance.find(req.user.role === "ADMIN" ? {} : { hostelId: req.user.assignedHostel });
  successResponse(res, StatusCodes.OK, "Attendance fetched", data);
});

const createObservationController = asyncHandler(async (req, res) => {
  const created = await createObservation(req.user, req.validated.body);
  successResponse(res, StatusCodes.CREATED, "Observation created", created);
});
const listObservations = asyncHandler(async (req, res) => {
  const data = req.user.role === "ADMIN"
    ? await StudyObservation.find()
    : await StudyObservation.find().populate({ path: "studentId", match: { assignedHostel: req.user.assignedHostel } });
  successResponse(res, StatusCodes.OK, "Observations fetched", data);
});

const seedAdmin = asyncHandler(async (_req, res) => {
  const exists = await Admin.findOne({ email: "admin@hostel.app" });
  if (!exists) await Admin.create({ fullName: "Super Admin", email: "admin@hostel.app", password: "StrongPass123!" });
  successResponse(res, StatusCodes.OK, "Seed ready");
});

module.exports = {
  login, refresh, logoutController, me,
  createHostel, listHostels, updateHostel, disableHostel,
  assignHostelWarden, hostelDetails, hostelAnalytics,
  createStudentController, listStudents,
  createWarden, listWardens, updateWarden,
  markAttendanceController, listAttendance,
  createObservationController, listObservations,
  seedAdmin,
};
