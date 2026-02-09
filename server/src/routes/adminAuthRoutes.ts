import express from "express";
import { adminAuthLogin, forgetPassword, varifiedOtp } from "../controllers/adminAuthController";
let adminAuthRoutes = express.Router();


adminAuthRoutes.post("/login", adminAuthLogin);
adminAuthRoutes.post("/forget-password", forgetPassword);
adminAuthRoutes.post("/verify-otp", varifiedOtp);

export default adminAuthRoutes; 