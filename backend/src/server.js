const app = require("./app");
const env = require("./config/env");
const { connectDB } = require("./config/db");
const { Admin, Hostel, Warden } = require("./models");
const { GENDERS, HOSTEL_TYPES } = require("./constants/enums");

async function seedDevUsers() {
  if (env.NODE_ENV === "production") return;

  const adminEmail = "admin@hostel.app";
  const wardenEmail = "warden@hostel.app";
  const password = "StrongPass123!";

  let hostel = await Hostel.findOne({ hostelName: "Boys Hostel A" });
  if (!hostel) {
    hostel = await Hostel.create({
      hostelName: "Boys Hostel A",
      hostelType: HOSTEL_TYPES.BOYS,
      capacity: 250,
      isActive: true,
    });
  }

  const admin = await Admin.findOne({ email: adminEmail });
  if (!admin) {
    await Admin.create({
      fullName: "Super Admin",
      email: adminEmail,
      password,
      isActive: true,
    });
  }

  let warden = await Warden.findOne({ email: wardenEmail });
  if (!warden) {
    warden = await Warden.create({
      fullName: "Demo Warden",
      email: wardenEmail,
      phone: "9876543210",
      password,
      gender: GENDERS.MALE,
      assignedHostel: hostel._id,
      isActive: true,
    });
  } else if (!warden.assignedHostel) {
    warden.assignedHostel = hostel._id;
    await warden.save();
  }

  if (!hostel.assignedWarden) {
    hostel.assignedWarden = warden._id;
    await hostel.save();
  }
}

async function bootstrap() {
  await connectDB();
  await seedDevUsers();
  app.listen(env.PORT, () => {
    // eslint-disable-next-line no-console
    console.log(`Backend listening on ${env.PORT}`);
  });
}

bootstrap().catch((error) => {
  // eslint-disable-next-line no-console
  console.error("Failed to start backend:", error);
  process.exit(1);
});
