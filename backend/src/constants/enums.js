const ROLES = Object.freeze({
  ADMIN: "ADMIN",
  WARDEN: "WARDEN",
});

const HOSTEL_TYPES = Object.freeze({
  BOYS: "BOYS",
  GIRLS: "GIRLS",
});

const HOSTEL_STATUS = Object.freeze({
  ACTIVE: "ACTIVE",
  FULL: "FULL",
  MAINTENANCE: "MAINTENANCE",
  INACTIVE: "INACTIVE",
});

const GENDERS = Object.freeze({
  MALE: "MALE",
  FEMALE: "FEMALE",
  OTHER: "OTHER",
});

const ATTENDANCE_STATUS = Object.freeze({
  PRESENT: "PRESENT",
  ABSENT: "ABSENT",
  LEAVE: "LEAVE",
});

module.exports = {
  ROLES,
  HOSTEL_TYPES,
  HOSTEL_STATUS,
  GENDERS,
  ATTENDANCE_STATUS,
};
