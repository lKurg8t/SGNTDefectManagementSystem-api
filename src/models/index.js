import { connectDB, sequelize } from "../db/sequelize.js";
import { Project } from "./Project.js";

const sync = async () => {
  await connectDB();
  // Create table if it doesn't exist; safe for dev
  await sequelize.sync({ alter: true });
  console.log("✅ Sequelize models synced");
};

sync().catch((e) => {
  console.error("Sequelize sync failed:", e);
  process.exit(1);
});

export { Project };
