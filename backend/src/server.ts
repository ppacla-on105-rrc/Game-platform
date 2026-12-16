import "dotenv/config";
import express from "express";
import cors from "cors";
import { clerkMiddleware, getAuth } from "@clerk/express";
import reviewRoutes from "./routes/reviewRoutes.js";
import gameRoutes from "./routes/gameRoutes.js";
import libraryRoutes from "./routes/libraryRoutes.js";

const app = express();
app.use(clerkMiddleware());

const port = Number(process.env.PORT ?? 3000);
const allowedOrigins = ["http://localhost:5173"];

app.use(
  cors({
    origin: allowedOrigins,
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE"],
    allowedHeaders: ["Content-Type", "Authorization"],
  })
);

app.use(express.json());

app.get("/health", (_req, res) => {
  res.json({
    message: "Game platform backend is running",
  });
});

app.get("/api/auth-check", (req, res) => {
  const { userId } = getAuth(req);

  if (!userId) {
    return res.status(401).json({ message: "Sign in required" });
  }

  return res.json({ message: "Signed in" });
});

app.use("/api", reviewRoutes);
app.use("/api/games", gameRoutes);
app.use("/api/library", libraryRoutes);

app.listen(port, () => {
  console.log(`Backend running at http://localhost:${port}`);
});