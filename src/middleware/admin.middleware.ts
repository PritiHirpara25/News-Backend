import { NextFunction, Request, Response } from "express";
import throwError from "../utils/throwError.js";

export const adminMiddleware = (req: Request, res: Response, next: NextFunction) => {
    try {

        if (req.user?.role !== 'admin') {
            return next(throwError("Access denied. Admin only", 403));
        }

        next();

    } catch (error) {
        return next(throwError("Invalid or expired token", 401));
    }
}