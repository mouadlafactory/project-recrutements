import express from "express";
import dotenv from "dotenv";
import { connectDB } from "./db/db-connect.js";
import usersRoutes from "./routes/users.routes.js";
import applicantsRoutes from "./routes/applicants.routes.js";
import statsRoutes from "./routes/stats.routes.js";
import cookieParser from "cookie-parser";
import cors from "cors";

dotenv.config();

const app = express();

// Configure CORS - must be first!
const corsOptions = {
  origin: true, // Temporarily allow all origins for debugging
  credentials: true,
  methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
  allowedHeaders: ["Content-Type", "Authorization"],
  exposedHeaders: ["Content-Length", "X-Content-Type-Options"],
};

app.use(cors(corsOptions));

// Security headers
// Apply security headers after CORS
app.use((req, res, next) => {
  if (req.method === 'OPTIONS') {
    return next();
  }
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('X-Frame-Options', 'DENY');
  res.setHeader('X-XSS-Protection', '1; mode=block');
  next();
});
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

connectDB();

app.use("/api/auth", usersRoutes);
app.use("/api/applicants", applicantsRoutes);
app.use("/api/stats", statsRoutes);

app.listen(process.env.PORT || 3000, () => {
  console.log(`Server is running on port ${process.env.PORT || 3000}`);
});
