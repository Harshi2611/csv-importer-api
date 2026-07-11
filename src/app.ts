import cors from "cors";
import express from "express";
import routes from "./routes";
const app = express();

// Middlewares
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use("/api/v1", routes);
// Health Check Route
app.get("/", (_req, res) => {
  res.status(200).json({
    success: true,
    message: "CSV Importer API is running 🚀",
  });
});

export default app;
