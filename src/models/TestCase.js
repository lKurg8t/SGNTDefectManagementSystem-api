import { DataTypes } from "sequelize";
import { sequelize } from "../db/sequelize.js";
import { v4 as uuidv4 } from "uuid";

export const TestCase = sequelize.define("TestCase", {
  id: {
    type: DataTypes.STRING(50),
    primaryKey: true,
    defaultValue: () => uuidv4()
  },
  name: { type: DataTypes.STRING(255), allowNull: false },
  details: { type: DataTypes.TEXT, allowNull: false },
  expectedResults: { type: DataTypes.TEXT, allowNull: false },
  priority: {
    type: DataTypes.ENUM("Low", "Medium", "High"),
    defaultValue: "Medium"
  },
  status: {
    type: DataTypes.ENUM("Draft", "Active", "Inactive"),
    defaultValue: "Draft"
  },
  createdOn: { type: DataTypes.DATEONLY, defaultValue: DataTypes.NOW },
  lastUpdated: { type: DataTypes.DATEONLY, defaultValue: DataTypes.NOW }
}, {
  tableName: "test_cases"
});
