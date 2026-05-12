const express = require("express");
const { auth, authorize, objectIdGuard, validate } = require("../middlewares");
const { ROLES } = require("../constants/enums");
const {
  login, logoutController, refresh, me, createHostel, listHostels, updateHostel, disableHostel,
  assignHostelWarden, hostelDetails, hostelAnalytics,
  createStudentController, listStudents, createWarden, listWardens, updateWarden,
  markAttendanceController, listAttendance, createObservationController, listObservations, seedAdmin,
} = require("../controllers/controllers");
const { assignWardenSchema, attendanceSchema, authLoginSchema, hostelSchema, hostelUpdateSchema, observationSchema, studentSchema, wardenSchema } = require("../validations/schemas");

const router = express.Router();

router.get("/health", (_req, res) => res.json({ success: true, message: "ok" }));
router.post("/seed/admin", seedAdmin);
router.post("/auth/login", validate(authLoginSchema), login);
router.post("/auth/refresh", refresh);
router.post("/auth/logout", logoutController);
router.get("/auth/me", auth, me);

router.get("/hostels", auth, listHostels);
router.get("/hostels/analytics", auth, authorize(ROLES.ADMIN), hostelAnalytics);
router.get("/hostels/:id/details", auth, objectIdGuard("id"), hostelDetails);
router.post("/hostels", auth, authorize(ROLES.ADMIN), validate(hostelSchema), createHostel);
router.patch("/hostels/:id", auth, authorize(ROLES.ADMIN), objectIdGuard("id"), validate(hostelUpdateSchema), updateHostel);
router.patch("/hostels/:id/assign-warden", auth, authorize(ROLES.ADMIN), objectIdGuard("id"), validate(assignWardenSchema), assignHostelWarden);
router.patch("/hostels/:id/disable", auth, authorize(ROLES.ADMIN), objectIdGuard("id"), disableHostel);

router.get("/students", auth, listStudents);
router.post("/students", auth, authorize(ROLES.ADMIN), validate(studentSchema), createStudentController);

router.get("/wardens", auth, authorize(ROLES.ADMIN), listWardens);
router.post("/wardens", auth, authorize(ROLES.ADMIN), validate(wardenSchema), createWarden);
router.patch("/wardens/:id", auth, authorize(ROLES.ADMIN), objectIdGuard("id"), validate(wardenSchema), updateWarden);

router.get("/attendance", auth, listAttendance);
router.post("/attendance", auth, authorize(ROLES.ADMIN, ROLES.WARDEN), validate(attendanceSchema), markAttendanceController);

router.get("/observations", auth, authorize(ROLES.ADMIN, ROLES.WARDEN), listObservations);
router.post("/observations", auth, authorize(ROLES.ADMIN, ROLES.WARDEN), validate(observationSchema), createObservationController);

module.exports = router;
