import express from "express";
import morgan from "morgan";
import helmet from "helmet";
import cors from "cors";
import dotenv from "dotenv";
import { connectDB } from "./db/sequelize.js";
import projectRoutes from "./routes/project.routes.js";
import { errorHandler } from "./middleware/error.js";
import testcaseRoutes from "./routes/testcase.routes.js";
import testcycleRoutes from "./routes/testcycle.routes.js";

dotenv.config();

const app = express();

app.use(helmet());
app.use(morgan("dev"));
app.use(express.json());
app.use(
  cors({
    origin: process.env.CORS_ORIGIN?.split(",") ?? "*",
    credentials: true
  })
);

app.get("/health", (req, res) => res.json({ ok: true, message: "API running" }));

app.use("/projects", projectRoutes);

app.use(errorHandler);

app.use("/test-cases", testcaseRoutes);

app.use("/test-cycles", testcycleRoutes);

const port = process.env.PORT || 5000;

const start = async () => {
  try {
    await connectDB();
    app.listen(port, () => {
      console.log(`🚀 API listening on http://localhost:${port}`);
    });
  } catch (err) {
    console.error("Failed to start server", err);
    process.exit(1);
  }
};
start();
