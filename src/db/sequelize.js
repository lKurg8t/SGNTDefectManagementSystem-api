import { Sequelize } from "sequelize";

const {
  DB_HOST, DB_PORT, DB_NAME, DB_USER, DB_PASS, DB_DIALECT
} = process.env;

export const sequelize = new Sequelize(DB_NAME, DB_USER, DB_PASS, {
  host: DB_HOST,
  port: Number(DB_PORT || 3306),
  dialect: DB_DIALECT || "mysql",
  logging: false,
  define: {
    freezeTableName: true,     // Don't pluralize table names
    underscored: true          // snake_case columns
  }
});

export const connectDB = async () => {
  await sequelize.authenticate();
  console.log("✅ MySQL connection established");
};
