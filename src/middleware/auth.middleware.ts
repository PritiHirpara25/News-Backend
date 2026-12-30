import { NextFunction, Request, Response } from "express";
import jwt from "jsonwebtoken";
import config from "../config/config.js";
import throwError from "../utils/throwError.js";

export const authMiddleware = (req: Request, res: Response, next: NextFunction) => {
    try {

        const token = req.cookies.token;

        if (!token) {
            return next(throwError("Unauthorized", 401));
        }

        const decoded = jwt.verify(token, config.JWT_SECRET);

        req.user = decoded as {
            _id: string;
            fullname: string;
            role: 'author' | 'admin'
        };

        next();

    } catch (error) {
        return next(throwError("Invalid or expired token", 401));
    }
}