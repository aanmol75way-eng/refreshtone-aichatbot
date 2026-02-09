import express from "express";
import adminAuthRoutes from "./adminAuthRoutes";
import chatBotRoutes from "./chatBotRoute";

let adminRoutes = express.Router();
adminRoutes.use("/admin-auth", adminAuthRoutes);
adminRoutes.use('/chatbot', chatBotRoutes)
export default adminRoutes;
