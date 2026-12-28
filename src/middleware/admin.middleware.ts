import { NextFunction, Request, Response } from "express";

export const adminMiddleware = (req: Request, res: Response, next: NextFunction) => {
    try {

        if (req.user?.role !== 'admin') {
            return res.status(403).json({
                message: "Access denied. Admin only"
            })
        }

        next();

    } catch (error) {
        return res.status(401).json({
            message: "Invalid or expired token"
        });
    }
}