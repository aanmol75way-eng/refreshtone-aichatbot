import { Request, Response, NextFunction } from "express";

// Custom Error Class
export class AppError extends Error {
    statusCode: number;
    isOperational: boolean;

    constructor(message: string, statusCode: number) {
        super(message);
        this.statusCode = statusCode;
        this.isOperational = true;

        Error.captureStackTrace(this, this.constructor);
    }
}

// Global Error Handler Middleware

export const errorHandler = (err: Error | AppError, req: Request, res: Response, next: NextFunction) => {
    // Default error values
    let statusCode = 500;
    let message = "Internal Server Error";
    let isOperational = false;

    // Check if it's our custom AppError
    if (err instanceof AppError) {
        statusCode = err.statusCode;
        message = err.message;
        isOperational = err.isOperational;
    }
    else if (err.name === "ValidationError") {
        // Mongoose validation error
        statusCode = 400;
        message = err.message;
    }
    else if (err.name === "CastError") {
        // Mongoose cast error (invalid ObjectId)
        statusCode = 400;
        message = "Invalid ID format";
    }
    else if (err.name === "JsonWebTokenError") {
        // JWT error
        statusCode = 401;
        message = "Invalid token";
    }
    else if (err.name === "TokenExpiredError") {
        // JWT expired
        statusCode = 401;
        message = "Token expired";
    }
    else if ((err as any).code === 11000) {
        // Mongoose duplicate key error
        statusCode = 409;
        message = "Duplicate field value entered";
    }

    // Log error for debugging (in production, use proper logging service)
    console.error("Error:", {
        message: err.message,
        stack: err.stack,
        statusCode,
    });

    // Send error response
    res.status(statusCode).json({
        status: false,
        message,
        ...(process.env.NODE_ENV === "development" && {
            error: err.message,
            stack: err.stack,
        }),
    });
};

// Async handler wrapper to catch errors in async route handlers
export const asyncHandler = (fn: Function) => {
    return (req: Request, res: Response, next: NextFunction) => {
        Promise.resolve(fn(req, res, next)).catch(next);
    };
};
