import { Request, Response, NextFunction } from "express";
import AuthService from "../services/auth/AuthService";

const authService = new AuthService();

export interface AuthenticatedRequest extends Request {
    user?: any;
}

export const authenticateToken = async (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1];

    if (!token) {
        return res.status(401).json({ success: false, message: "Access token required" });
    }

    try {
        const user = await authService.validateSession(token);
        if (!user) {
            return res.status(403).json({ success: false, message: "Invalid or expired token" });
        }

        req.user = user;
        next();
    } catch (error) {
        return res.status(403).json({ success: false, message: "Token validation failed" });
    }
};

export const refreshToken = async (req: Request, res: Response) => {
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1];

    if (!token) {
        return res.status(401).json({ success: false, message: "Access token required" });
    }

    try {
        const newToken = await authService.refreshSession(token);
        if (!newToken) {
            return res.status(403).json({ success: false, message: "Invalid or expired token" });
        }

        res.json({ success: true, token: newToken });
    } catch (error) {
        res.status(403).json({ success: false, message: "Token refresh failed" });
    }
};
