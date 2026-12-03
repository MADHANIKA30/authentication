import mongoose from "mongoose";
import express from "express";
import dotenv from "dotenv";
import authRoutes from "./Routes/authRoutes.js";
import dns from "node:dns";
import cors from "cors";

dns.setServers(["8.8.8.8", "8.8.4.4"]);
dotenv.config();

const port = process.env.PORT || 5000;
const app = express();
app.use(cors({
    origin: "http://localhost:5173",
    methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"]
}));

app.use(express.json());
app.get("/", (req, res) => {
    res.send("Smart Resource Management Backend is running!");
});
app.use("/api/auth", authRoutes);
app.use((error, req, res, next) => {
    if (error.type === "entity.parse.failed") {
        return res.status(400).json({
            msg: "Invalid JSON body. Check the quotes, commas, and braces."
        });
    }

    console.error("Request failed:", error);
    res.status(500).json({ msg: "Internal server error" });
});

mongoose.set("sanitizeFilter", true);

const startServer = async () => {
    try {
        const mongoUri = process.env.MONGO_URI || process.env.MONGODB_URI;
        if (!mongoUri) {
            throw new Error("MONGO_URI is missing. Add it to backend_hash/.env.");
        }

        await mongoose.connect(mongoUri);
        console.log("MongoDB connected successfully");

        app.listen(port, () => {
            console.log(`Server running on http://localhost:${port}`);
        });
    } catch (error) {
        console.error("Server startup failed:", error.message);
        process.exitCode = 1;
    }
};

mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB connected successfully"))
  .catch((err) => console.error("MongoDB connection failed:", err));

startServer(); 