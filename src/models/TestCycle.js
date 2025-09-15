import { DataTypes } from "sequelize";
import { sequelize } from "../db/sequelize.js";
import { v4 as uuidv4 } from "uuid";

export const TestCycle = sequelize.define("TestCycle", {
  cycle_id: {
    type: DataTypes.STRING(50),
    primaryKey: true,
    defaultValue: () => "TCY-" + Math.floor(Math.random() * 100000)
  },
  project_id: { type: DataTypes.STRING(50), allowNull: false },
  cycle_name: { type: DataTypes.STRING(255), allowNull: false },
  duration: { type: DataTypes.STRING(50) },
  start_date: { type: DataTypes.DATEONLY, allowNull: false },
  end_date: { type: DataTypes.DATEONLY, allowNull: false },
  description: { type: DataTypes.TEXT },
  status: {
    type: DataTypes.ENUM("Active", "Closed", "Draft"),
    defaultValue: "Active"
  },
  progress: { type: DataTypes.STRING(20), defaultValue: "0%" }
}, {
  tableName: "test_cycles"
});
