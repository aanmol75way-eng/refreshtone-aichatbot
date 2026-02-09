import { Request, Response } from "express";
import adminAuthModel from "../models/adminAuthModel";
import { asyncHandler, AppError } from "../common/app-errorwiddleware";
import { verifyRefreshToken, generateAccessToken } from "../common/tokenUtils";

/**
 * Refresh access token using a valid refresh token
 */
const refreshTokenController = asyncHandler(async (req: Request, res: Response) => {
    const { refreshToken } = req.body;

    if (!refreshToken) {
        throw new AppError("Refresh token is required", 400);
    }

    let decoded;
    try {
        decoded = verifyRefreshToken(refreshToken);
    } catch (error) {
        throw new AppError("Invalid or expired refresh token", 401);
    }

    const admin = await adminAuthModel.findOne({ adminEmail: decoded.adminEmail });

    if (!admin) {
        throw new AppError("Admin not found", 404);
    }

    if (admin.refreshToken !== refreshToken) {
        throw new AppError("Invalid refresh token", 401);
    }

    if (admin.refreshTokenExpiry && admin.refreshTokenExpiry < new Date()) {
        throw new AppError("Refresh token has expired", 401);
    }

    const newAccessToken = generateAccessToken({
        adminEmail: admin.adminEmail,
        id: admin._id.toString()
    });

    admin.adminToken = newAccessToken;
    await admin.save();

    return res.status(200).json({
        status: true,
        message: "Access token refreshed successfully",
        accessToken: newAccessToken,
    });
});

export default refreshTokenController;
