import jwt from "jsonwebtoken";

export interface TokenPayload {
    adminEmail: string;
    id?: string;
}

/**
 * Generate an access token (short-lived)
 * @param payload - Data to encode in the token
 * @returns Access token string
 */
export const generateAccessToken = (payload: TokenPayload): string => {
    const secret = process.env.JWT_SECRET as string;
    const expiresIn = process.env.ACCESS_TOKEN_EXPIRY || "15m";

    return jwt.sign(payload, secret, { expiresIn } as any);
};

/**
 * Generate a refresh token (long-lived)
 * @param payload - Data to encode in the token
 * @returns Refresh token string
 */
export const generateRefreshToken = (payload: TokenPayload): string => {
    const secret = process.env.REFRESH_TOKEN_SECRET as string;
    const expiresIn = process.env.REFRESH_TOKEN_EXPIRY || "7d";

    return jwt.sign(payload, secret, { expiresIn } as any);
};

/**
 * Verify access token
 * @param token - Access token to verify
 * @returns Decoded token payload
 */
export const verifyAccessToken = (token: string): TokenPayload => {
    return jwt.verify(token, process.env.JWT_SECRET as string) as TokenPayload;
};

/**
 * Verify refresh token
 * @param token - Refresh token to verify
 * @returns Decoded token payload
 */
export const verifyRefreshToken = (token: string): TokenPayload => {
    return jwt.verify(token, process.env.REFRESH_TOKEN_SECRET as string) as TokenPayload;
};

/**
 * Calculate refresh token expiry date
 * @returns Date object representing when the refresh token expires
 */
export const getRefreshTokenExpiry = (): Date => {
    const expiryDays = parseInt(process.env.REFRESH_TOKEN_EXPIRY_DAYS || "7");
    const expiryDate = new Date();
    expiryDate.setDate(expiryDate.getDate() + expiryDays);
    return expiryDate;
};
