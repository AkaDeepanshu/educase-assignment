import express from "express";
import compression from "compression";
import cors from "cors";
import dotenv from "dotenv";
import db from "./config/db.js";
import schoolRoutes from "./routes/schoolRoutes.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 8000;

// Middleware
app.use(compression());
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes
app.use("/api",schoolRoutes);
app.get("/",(req,res)=>{
  return res.json({
    "success":true,
    "message":"School managment api is running",
    "GET /api/listSchools": "Get all schools",
    "POST /api/addSchool": "Create a new school"
  })
})

// Start server
const startServer = async () => {
  try {
    // Test database connection
    const isDbConnected = await db.testConnection();
    if (!isDbConnected) {
      throw new Error('Database connection failed');
    }

    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  } catch (error) {
    console.error('Failed to start server:', error.message);
    process.exit(1);
  }
};

startServer();

export default app;
