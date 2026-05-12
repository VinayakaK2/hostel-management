const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const { ATTENDANCE_STATUS, GENDERS, HOSTEL_STATUS, HOSTEL_TYPES, ROLES } = require("../constants/enums");

const commonOptions = { timestamps: true, versionKey: false };

const adminSchema = new mongoose.Schema(
  {
    fullName: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    password: { type: String, required: true, minlength: 8, select: false },
    isActive: { type: Boolean, default: true },
    role: { type: String, default: ROLES.ADMIN, enum: [ROLES.ADMIN] },
  },
  commonOptions
);

const hostelSchema = new mongoose.Schema(
  {
    hostelName: { type: String, required: true, trim: true },
    hostelType: { type: String, required: true, enum: Object.values(HOSTEL_TYPES) },
    capacity: { type: Number, required: true, min: 0 },
    description: { type: String, default: "", trim: true },
    status: { type: String, enum: Object.values(HOSTEL_STATUS), default: HOSTEL_STATUS.ACTIVE },
    assignedWarden: { type: mongoose.Schema.Types.ObjectId, ref: "Warden", default: null },
    isActive: { type: Boolean, default: true },
  },
  commonOptions
);

const wardenSchema = new mongoose.Schema(
  {
    fullName: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    phone: { type: String, required: true, trim: true },
    password: { type: String, required: true, minlength: 8, select: false },
    assignedHostel: { type: mongoose.Schema.Types.ObjectId, ref: "Hostel", default: null },
    gender: { type: String, required: true, enum: Object.values(GENDERS) },
    isActive: { type: Boolean, default: true },
    role: { type: String, default: ROLES.WARDEN, enum: [ROLES.WARDEN] },
  },
  commonOptions
);

const studentSchema = new mongoose.Schema(
  {
    fullName: { type: String, required: true, trim: true },
    studentId: { type: String, required: true, unique: true, trim: true },
    gender: { type: String, required: true, enum: [GENDERS.MALE, GENDERS.FEMALE] },
    course: { type: String, required: true, trim: true },
    phoneNumber: { type: String, required: true, trim: true },
    parentPhoneNumber: { type: String, required: true, trim: true },
    assignedHostel: { type: mongoose.Schema.Types.ObjectId, ref: "Hostel", required: true },
    status: { type: String, default: "ACTIVE", enum: ["ACTIVE", "INACTIVE"] },
  },
  commonOptions
);

const attendanceSchema = new mongoose.Schema(
  {
    studentId: { type: mongoose.Schema.Types.ObjectId, ref: "Student", required: true },
    hostelId: { type: mongoose.Schema.Types.ObjectId, ref: "Hostel", required: true },
    date: { type: Date, required: true },
    status: { type: String, required: true, enum: Object.values(ATTENDANCE_STATUS) },
    leaveReason: { type: String, default: null },
    markedBy: { type: mongoose.Schema.Types.ObjectId, required: true, refPath: "markedByModel" },
    markedByModel: { type: String, required: true, enum: ["Admin", "Warden"] },
  },
  commonOptions
);
attendanceSchema.index({ studentId: 1, date: 1 }, { unique: true });

const observationSchema = new mongoose.Schema(
  {
    studentId: { type: mongoose.Schema.Types.ObjectId, ref: "Student", required: true },
    note: { type: String, required: true, minlength: 10, trim: true },
    createdBy: { type: mongoose.Schema.Types.ObjectId, required: true, refPath: "createdByModel" },
    createdByModel: { type: String, required: true, enum: ["Admin", "Warden"] },
    date: { type: Date, required: true },
  },
  commonOptions
);

const refreshTokenSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, required: true },
    role: { type: String, required: true, enum: Object.values(ROLES) },
    tokenHash: { type: String, required: true },
    expiresAt: { type: Date, required: true },
    revokedAt: { type: Date, default: null },
  },
  commonOptions
);

async function hashPassword() {
  if (!this.isModified("password")) return;
  this.password = await bcrypt.hash(this.password, 12);
}
adminSchema.pre("save", hashPassword);
wardenSchema.pre("save", hashPassword);

const Admin = mongoose.model("Admin", adminSchema);
const Hostel = mongoose.model("Hostel", hostelSchema);
const Warden = mongoose.model("Warden", wardenSchema);
const Student = mongoose.model("Student", studentSchema);
const Attendance = mongoose.model("Attendance", attendanceSchema);
const StudyObservation = mongoose.model("StudyObservation", observationSchema);
const RefreshToken = mongoose.model("RefreshToken", refreshTokenSchema);

module.exports = { Admin, Hostel, Warden, Student, Attendance, StudyObservation, RefreshToken };
