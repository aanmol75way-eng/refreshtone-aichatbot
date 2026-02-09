import dotenv from "dotenv";
dotenv.config();
import express from "express";
import cors from "cors";
import mongoose from "mongoose";
import adminRoutes from "./routes/adminRoutes";
import adminAuthModel from "./models/adminAuthModel";
import { errorHandler } from "./common/app-errorwiddleware";
import bcrypt from "bcrypt";
const app = express();
app.use(cors());
app.use(express.json());


app.use('/admin', adminRoutes)

// Error handling middleware (must be last)
app.use(errorHandler);

const PORT = process.env.PORT || 3000;
const DBNAME = process.env.DBNAME as string;
mongoose.connect(DBNAME)
    .then(async () => {
        console.log("Connected to MongoDB");
        let adminEmail = process.env.ADMINEMAIL as string;
        let adminPassword = process.env.ADMINPASSWORD as string;
        let checkEmail = await adminAuthModel.findOne({ adminEmail })
        if (!checkEmail) {
            let encryptPass = bcrypt.hashSync(adminPassword, 10)
            let adminAuth = new adminAuthModel({
                adminEmail,
                adminPassword: encryptPass,
            })
            await adminAuth.save();
        }

        app.listen(PORT, () => {
            console.log(`Server is running on port ${PORT}`);
        });
    })
    .catch((error) => {
        console.error("Error connecting to MongoDB:", error);
    });
