import mongoose from "mongoose";
import bcrypt from "bcrypt";
import User from "./models/userModel.js";
import "./repositories/divesRepository.js";
import "./repositories/buddiesRepository.js";

const Dive = mongoose.model("Dive");
const Buddy = mongoose.model("Buddy");

const PASSWORD = "password123";

const users = [
  { email: "alice@example.com", role: "member" },
  { email: "bob@example.com", role: "member" },
  { email: "admin@example.com", role: "admin" },
];

const dives = [
  { owner: "alice@example.com", date: "2026-06-14", location: "Blue Hole, Dahab", diveTime: 52, maxDepth: 28, equipment: "BCD, 12L steel tank, 5mm wetsuit", decompressionTime: 3, notes: "Great visibility, saw a turtle near the arch." },
  { owner: "alice@example.com", date: "2026-06-15", location: "Thistlegorm wreck", diveTime: 41, maxDepth: 30, equipment: "BCD, 15L tank, dive computer", decompressionTime: 5, notes: "Strong current on the descent line." },
  { owner: "alice@example.com", date: "2026-08-02", location: "Cozumel", diveTime: 60, maxDepth: 12, equipment: "Rental gear", decompressionTime: 0, notes: "Drift dive along the reef." },
  { owner: "bob@example.com", date: "2026-07-09", location: "Great Barrier Reef", diveTime: 48, maxDepth: 18, equipment: "BCD, 12L tank", decompressionTime: 0, notes: "Reef sharks and a big school of fusiliers." },
  { owner: "bob@example.com", date: "2026-07-11", location: "Cape Ann, Massachusetts", diveTime: 35, maxDepth: 15, equipment: "7mm wetsuit, hood, gloves", decompressionTime: 0, notes: "Cold water, about 8 m visibility." },
  { owner: "admin@example.com", date: "2026-05-20", location: "Silfra, Iceland", diveTime: 30, maxDepth: 10, equipment: "Drysuit, undergarments", decompressionTime: 0, notes: "Clearest water I have ever seen." },
];

const buddies = [
  { owner: "alice@example.com", name: "Juan Hormaechea", certification: "PADI Advanced Open Water", email: "juan@example.com" },
  { owner: "alice@example.com", name: "Amita Vellal", certification: "SSI Open Water", email: "amita@example.com" },
  { owner: "bob@example.com", name: "Jingpei Wu", certification: "PADI Rescue Diver", email: "jingpei@example.com" },
  { owner: "bob@example.com", name: "Sam Rivera", certification: "NAUI Scuba Diver" },
];

const run = async () => {
  await mongoose.connect(
    process.env.MONGODB_URI ||
      "mongodb://dev:devpassword@mongo:27017/divelog?authSource=admin",
  );

  await Promise.all([
    User.deleteMany({}),
    Dive.deleteMany({}),
    Buddy.deleteMany({}),
  ]);

  const passwordHash = await bcrypt.hash(PASSWORD, 10);
  const createdUsers = await User.insertMany(
    users.map((user) => ({ ...user, passwordHash })),
  );
  const idByEmail = Object.fromEntries(
    createdUsers.map((user) => [user.email, user._id]),
  );

  const withOwner = ({ owner, ...record }) => ({
    ...record,
    ownerId: idByEmail[owner],
  });

  await Dive.insertMany(dives.map(withOwner));
  await Buddy.insertMany(buddies.map(withOwner));

  console.log(
    `Seeded ${users.length} users, ${dives.length} dives and ${buddies.length} buddies.`,
  );
  console.log(`Log in as any of ${users.map((u) => u.email).join(", ")} with password "${PASSWORD}".`);
  await mongoose.disconnect();
};

run().catch(async (error) => {
  console.error(error);
  await mongoose.disconnect();
  process.exit(1);
});