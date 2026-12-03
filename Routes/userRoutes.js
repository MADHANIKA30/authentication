import express from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import User from "../model/User.js";

const router = express.Router();

//GET LOGGED IN USER PROFILE
router.get("/profile", async (req, res) => {

    res.status(200).json({
        msg: "User profile fetched successfully",
        user: req.user
    });
});

//ADMIN ONLY ROUTE
router.get("/admin", authMiddleware, authorizeRoles("admin"),
    (req, res) => {
        res.status(200).json({
            msg: "Admin route accessed successfully",
            user: req.user
        });
    }
);

//MEMBER ONLY ROUTE
router.get("/member", authMiddleware, authorizeRoles("member"),
    (req, res) => {
        res.status(200).json({
            msg: "Member route accessed successfully",
            user: req.user
        });
    }
);