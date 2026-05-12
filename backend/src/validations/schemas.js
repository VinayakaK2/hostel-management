const { z } = require("zod");
const { ATTENDANCE_STATUS, GENDERS, HOSTEL_STATUS, HOSTEL_TYPES } = require("../constants/enums");

const phoneRegex = /^[6-9]\d{9}$/;

const authLoginSchema = z.object({
  body: z.object({
    email: z.email(),
    password: z.string().min(8),
    role: z.enum(["ADMIN", "WARDEN"]),
  }),
  query: z.object({}).optional(),
  params: z.object({}).optional(),
});

const hostelSchema = z.object({
  body: z.object({
    hostelName: z.string().min(2),
    hostelType: z.enum([HOSTEL_TYPES.BOYS, HOSTEL_TYPES.GIRLS]),
    capacity: z.number().int().nonnegative(),
    description: z.string().max(500).optional(),
    status: z.enum(Object.values(HOSTEL_STATUS)).optional(),
    assignedWarden: z.string().optional().nullable(),
  }),
  query: z.object({}).optional(),
  params: z.object({}).optional(),
});

const hostelUpdateSchema = z.object({
  body: z.object({
    hostelName: z.string().min(2).optional(),
    hostelType: z.enum([HOSTEL_TYPES.BOYS, HOSTEL_TYPES.GIRLS]).optional(),
    capacity: z.number().int().nonnegative().optional(),
    description: z.string().max(500).optional(),
    status: z.enum(Object.values(HOSTEL_STATUS)).optional(),
    assignedWarden: z.string().optional().nullable(),
    isActive: z.boolean().optional(),
  }),
  query: z.object({}).optional(),
  params: z.object({}).optional(),
});

const assignWardenSchema = z.object({
  body: z.object({
    wardenId: z.string().nullable(),
  }),
  query: z.object({}).optional(),
  params: z.object({
    id: z.string(),
  }),
});

const studentSchema = z.object({
  body: z.object({
    fullName: z.string().min(2),
    studentId: z.string().min(2),
    gender: z.enum([GENDERS.MALE, GENDERS.FEMALE]),
    course: z.string().min(2),
    phoneNumber: z.string().regex(phoneRegex),
    parentPhoneNumber: z.string().regex(phoneRegex),
    assignedHostel: z.string(),
    status: z.enum(["ACTIVE", "INACTIVE"]).optional(),
  }),
  query: z.object({}).optional(),
  params: z.object({}).optional(),
});

const wardenSchema = z.object({
  body: z.object({
    fullName: z.string().min(2),
    email: z.email(),
    phone: z.string().regex(phoneRegex),
    password: z.string().min(8).optional(),
    assignedHostel: z.string().optional().nullable(),
    gender: z.enum([GENDERS.MALE, GENDERS.FEMALE, GENDERS.OTHER]),
    isActive: z.boolean().optional(),
  }),
  query: z.object({}).optional(),
  params: z.object({}).optional(),
});

const attendanceSchema = z.object({
  body: z.object({
    studentId: z.string(),
    hostelId: z.string(),
    date: z.coerce.date(),
    status: z.enum([ATTENDANCE_STATUS.PRESENT, ATTENDANCE_STATUS.ABSENT, ATTENDANCE_STATUS.LEAVE]),
    leaveReason: z.string().optional().nullable(),
  }),
  query: z.object({}).optional(),
  params: z.object({}).optional(),
});

const observationSchema = z.object({
  body: z.object({
    studentId: z.string(),
    note: z.string().min(10),
    date: z.coerce.date(),
  }),
  query: z.object({}).optional(),
  params: z.object({}).optional(),
});

module.exports = {
  authLoginSchema,
  hostelSchema,
  hostelUpdateSchema,
  assignWardenSchema,
  studentSchema,
  wardenSchema,
  attendanceSchema,
  observationSchema,
};
