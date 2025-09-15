import { DataTypes } from "sequelize";
import { sequelize } from "../db/sequelize.js";
import { v4 as uuidv4 } from "uuid";

export const Project = sequelize.define("Project", {
  id: {
    type: DataTypes.STRING(50),
    primaryKey: true,
    allowNull: false,
    defaultValue: () => uuidv4()
  },
  name: {
    type: DataTypes.STRING(255),
    allowNull: false
  },
  description: {
    type: DataTypes.TEXT,
    allowNull: false,
    defaultValue: ""
  },
  status: {
    type: DataTypes.ENUM("active", "development", "completed"),
    allowNull: false
  },
  progress: {
    type: DataTypes.INTEGER,
    allowNull: false,
    defaultValue: 0,
    validate: { min: 0, max: 100 }
  },
  teamSize: {
    type: DataTypes.INTEGER,
    allowNull: false,
    defaultValue: 0
  },
  bugs: {
    type: DataTypes.INTEGER,
    allowNull: false,
    defaultValue: 0
  },
  testCases: {
    type: DataTypes.INTEGER,
    allowNull: false,
    defaultValue: 0
  },
  startDate: {
    type: DataTypes.DATEONLY, // YYYY-MM-DD
    allowNull: false
  }
}, {
  tableName: "projects"
});
