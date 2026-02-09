import { Request, Response } from "express"
import adminAuthModel from "../models/adminAuthModel";
import bcrypt from "bcrypt";
import { asyncHandler, AppError } from "../common/app-errorwiddleware";
import { generateAccessToken, generateRefreshToken, getRefreshTokenExpiry } from "../common/tokenUtils";
import transporter from "../config/emailConfig";
const userOtp = new Map<string, number>();

export const adminAuthLogin = asyncHandler(async (req: Request, res: Response) => {
    const { adminEmail, adminPassword } = req.body;
    console.log(req.body);
    if (!adminEmail || !adminPassword) {
        throw new AppError("Admin email and password are required", 400);
    }

    const checkEmail = await adminAuthModel.findOne({ adminEmail });
    if (!checkEmail) {
        throw new AppError("Admin email not found", 404);
    }

    const checkPass = await bcrypt.compareSync(adminPassword, checkEmail.adminPassword);
    if (!checkPass) {
        throw new AppError("Invalid password", 401);
    }

    const accessToken = generateAccessToken({
        adminEmail: checkEmail.adminEmail,
        id: checkEmail._id.toString()
    });


    const refreshToken = generateRefreshToken({
        adminEmail: checkEmail.adminEmail,
        id: checkEmail._id.toString()
    });


    checkEmail.adminToken = accessToken;
    checkEmail.refreshToken = refreshToken;
    checkEmail.refreshTokenExpiry = getRefreshTokenExpiry();
    await checkEmail.save();

    return res.status(200).json({
        status: true,
        message: "Admin login successfully",
        accessToken,
        refreshToken,
    });
});


export const forgetPassword = asyncHandler(async (req: Request, res: Response) => {
    let { adminEmail } = req.body;
    let checkEmail = await adminAuthModel.findOne({ adminEmail });
    if (!checkEmail) {
        throw new AppError("Admin email not found", 404);
    }
    const getOtp = Math.floor(10000 + Math.random() * 90000).toString();
    console.log(getOtp);
    userOtp.set('ADMINOTP', Number(getOtp));
    await transporter.sendMail({
        from: '"ADMIN DEV" <aanmol.75way@gmail.com>',
        to: adminEmail,
        subject: "Your OTP Code",
        text: `Your One-Time Password (OTP) is ${getOtp}. This code is valid for 5 minutes. Do not share it with anyone.`,
        html: `
                <div style="font-family: Arial, sans-serif; max-width: 480px; margin: auto; padding: 20px; border: 1px solid #e5e7eb; border-radius: 8px;">
                    <h2 style="text-align: center; color: #111827;">OTP Verification</h2>
                    
                    <p style="color: #374151; font-size: 14px;">
                    Use the following One-Time Password (OTP) to complete your verification:
                    </p>

                    <div style="text-align: center; margin: 24px 0;">
                    <span style="
                        display: inline-block;
                        font-size: 24px;
                        font-weight: bold;
                        letter-spacing: 4px;
                        color: #111827;
                        background: #f3f4f6;
                        padding: 12px 20px;
                        border-radius: 6px;
                    ">
                        ${getOtp}
                    </span>
                    </div>

                    <p style="color: #6b7280; font-size: 13px;">
                    This OTP is valid for <strong>5 minutes</strong>.
                    </p>

                    <p style="color: #6b7280; font-size: 13px;">
                    Do not share this code with anyone. Our team will never ask for it.
                    </p>

                    <hr style="margin: 20px 0; border: none; border-top: 1px solid #e5e7eb;" />

                    <p style="font-size: 12px; color: #9ca3af; text-align: center;">
                    If you didn't request this, you can safely ignore this email.
                    </p>
                </div>`
    });

    return res.status(200).json({
        status: true,
        message: "Otp sent successfully",
    });
});

export const varifiedOtp = async (req: Request, res: Response) => {
    let { adminEmail, otp } = req.body;
    if (!adminEmail || !otp) {
        throw new AppError("Admin email and otp are required", 400);
    }
    let checkOtp = userOtp.get('ADMINOTP');
    if (!checkOtp) {
        throw new AppError("Otp not found", 404);
    }
    if (checkOtp !== Number(otp)) {
        throw new AppError("Invalid otp", 401);
    }
    userOtp.delete('ADMINOTP');
    return res.status(200).json({
        status: true,
        message: "Otp varified successfully",
    });
}   