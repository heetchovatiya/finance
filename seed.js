require("dotenv").config();
const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const User = require("./src/models/User");
const FinancialRecord = require("./src/models/FinancialRecord");

const SALT_ROUNDS = 10;

const users = [
  {
    name: "Admin User",
    email: "admin@finance.com",
    password: "Admin@123",
    role: "admin",
    status: "active",
  },
  {
    name: "Analyst User",
    email: "analyst@finance.com",
    password: "Analyst@123",
    role: "analyst",
    status: "active",
  },
  {
    name: "Viewer User",
    email: "viewer@finance.com",
    password: "Viewer@123",
    role: "viewer",
    status: "active",
  },
];

const generateRecords = (adminId) => {
  const categories = {
    income: ["salary", "freelance", "investment", "bonus"],
    expense: ["rent", "food", "utilities", "transport", "healthcare", "entertainment"],
  };

  const records = [
    // Income records
    { amount: 12000, type: "income", category: "salary", daysAgo: 5, notes: "Monthly salary - January" },
    { amount: 12000, type: "income", category: "salary", daysAgo: 35, notes: "Monthly salary - December" },
    { amount: 12000, type: "income", category: "salary", daysAgo: 65, notes: "Monthly salary - November" },
    { amount: 3500, type: "income", category: "freelance", daysAgo: 12, notes: "Web development project" },
    { amount: 5000, type: "income", category: "freelance", daysAgo: 80, notes: "Mobile app design" },
    { amount: 8000, type: "income", category: "investment", daysAgo: 20, notes: "Stock dividends Q4" },
    { amount: 15000, type: "income", category: "bonus", daysAgo: 45, notes: "Year-end performance bonus" },
    { amount: 4500, type: "income", category: "investment", daysAgo: 100, notes: "Mutual fund returns" },

    // Expense records
    { amount: 2500, type: "expense", category: "rent", daysAgo: 3, notes: "Monthly rent payment" },
    { amount: 2500, type: "expense", category: "rent", daysAgo: 33, notes: "Monthly rent payment" },
    { amount: 2500, type: "expense", category: "rent", daysAgo: 63, notes: "Monthly rent payment" },
    { amount: 800, type: "expense", category: "food", daysAgo: 2, notes: "Groceries and dining" },
    { amount: 650, type: "expense", category: "food", daysAgo: 15, notes: "Weekly grocery run" },
    { amount: 920, type: "expense", category: "food", daysAgo: 50, notes: "Holiday dinner and supplies" },
    { amount: 350, type: "expense", category: "utilities", daysAgo: 7, notes: "Electricity and internet bill" },
    { amount: 400, type: "expense", category: "utilities", daysAgo: 37, notes: "Water and gas bill" },
    { amount: 200, type: "expense", category: "transport", daysAgo: 10, notes: "Monthly metro pass" },
    { amount: 1500, type: "expense", category: "healthcare", daysAgo: 25, notes: "Annual health checkup" },
    { amount: 300, type: "expense", category: "entertainment", daysAgo: 8, notes: "Movie and concert tickets" },
    { amount: 450, type: "expense", category: "transport", daysAgo: 90, notes: "Car maintenance and fuel" },
  ];

  return records.map((record) => ({
    amount: record.amount,
    type: record.type,
    category: record.category,
    date: new Date(Date.now() - record.daysAgo * 24 * 60 * 60 * 1000),
    notes: record.notes,
    createdBy: adminId,
    isDeleted: false,
  }));
};

const seed = async () => {
  try {
    console.log("🌱 Connecting to MongoDB...");
    await mongoose.connect(process.env.MONGODB_URI);
    console.log("✅ Connected to MongoDB");

    // Clear existing data
    console.log("🗑️  Clearing existing data...");
    await User.deleteMany({});
    await FinancialRecord.deleteMany({});

    // Create users
    console.log("👤 Creating users...");
    const createdUsers = [];
    for (const userData of users) {
      const passwordHash = await bcrypt.hash(userData.password, SALT_ROUNDS);
      const user = await User.create({
        name: userData.name,
        email: userData.email,
        passwordHash,
        role: userData.role,
        status: userData.status,
      });
      createdUsers.push(user);
      console.log(`   ✅ ${user.email} (${user.role})`);
    }

    // Create financial records
    const adminUser = createdUsers.find((u) => u.role === "admin");
    const records = generateRecords(adminUser._id);

    console.log("💰 Creating financial records...");
    await FinancialRecord.insertMany(records);
    console.log(`   ✅ ${records.length} records created`);

    // Summary
    console.log("\n📊 Seed Summary:");
    console.log(`   Users: ${createdUsers.length}`);
    console.log(`   Records: ${records.length}`);
    console.log("\n🔑 Login Credentials:");
    console.log("   admin@finance.com    / Admin@123    (admin)");
    console.log("   analyst@finance.com  / Analyst@123  (analyst)");
    console.log("   viewer@finance.com   / Viewer@123   (viewer)");
    console.log("\n✅ Seed completed successfully!");

    await mongoose.connection.close();
    process.exit(0);
  } catch (error) {
    console.error("❌ Seed failed:", error.message);
    await mongoose.connection.close();
    process.exit(1);
  }
};

seed();
