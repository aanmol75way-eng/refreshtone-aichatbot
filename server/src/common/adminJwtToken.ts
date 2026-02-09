import { NextFunction, Request, Response } from "express";
import { AppError } from "./app-errorwiddleware";
import { verifyAccessToken } from "./tokenUtils";

export const adminCheckToken = (req: Request, res: Response, next: NextFunction) => {
    let token = req.headers.authorization;

    if (!token) {
        throw new AppError("No token provided", 401);
    }

    token = token.split(" ")[1];

    try {
        const decoded = verifyAccessToken(token);
        req.body.adminEmail = decoded.adminEmail;
        req.body.id = decoded.id;
        next();
    } catch (error) {
        throw new AppError("Invalid or expired access token", 401);
    }
};