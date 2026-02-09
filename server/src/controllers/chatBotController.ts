import { GoogleGenerativeAI } from "@google/generative-ai";
import { Request, Response } from "express";
import { asyncHandler, AppError } from "../common/app-errorwiddleware";

const genAI = new GoogleGenerativeAI(
    process.env.GEMINIKEY as string
);

export const chatBotController = asyncHandler(async (req: Request, res: Response) => {
    console.log(req.body);
    const { message } = req.body;

    if (!message || typeof message !== "string") {
        throw new AppError("Message is required", 400);
    }

    const model = genAI.getGenerativeModel({
        model: "gemini-2.5-flash",
    });

    try {
        const result = await model.generateContent(message);
        const reply = result.response.text();

        return res.status(200).json({
            status: true,
            reply,
        });
    } catch (error: any) {
        console.error("Gemini Error:", error);

        const status = error?.response?.status || error?.statusCode;

        if (status === 429) {
            throw new AppError("Free quota exceeded. Try later.", 429);
        }

        if (status === 404) {
            throw new AppError("Gemini model not available. Check model name.", 500);
        }

        throw new AppError("Gemini internal error", 500);
    }
});
