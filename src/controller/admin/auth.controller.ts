import { NextFunction, type Request, type Response } from "express";
import User from "../../models/users.model.js";
import bcrypt from 'bcrypt';
import jwt from "jsonwebtoken";
import config from "../../config/config.js";
import throwError from "../../utils/throwError.js";

export const adminLogin = async (req: Request, res: Response, next: NextFunction) => {
    try {

        const { username, password } = req.body;

        if (!username || !password) {
            return next(throwError("Username and password are required", 400));
        }

        const user = await User.findOne({ username });
        if (!user) {
            return next(throwError("Invalid username or password", 401));
        }

        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return next(throwError("Invalid username or password", 401));
        }

        const jwtData = {
            _id: user._id,
            fullname: user.fullname,
            role: user.role
        }

        const token = jwt.sign(
            jwtData,
            config.JWT_SECRET,
            { expiresIn: '1d' }
        )

        res.cookie('token', token,
            {
                httpOnly: true,
                secure: false,
                sameSite: "lax",
                maxAge: 24 * 60 * 60 * 1000
            }
        )

        return res.status(200).json({
            message: "Login Successfully",
            user: {
                _id: user._id,
                fullname: user.fullname,
                username: user.username,
                role: user.role
            }
        })

    } catch (error: any) {
        return next(error);
    }
}

export const logout = (req: Request, res: Response, next: NextFunction) => {
    try {

        res.clearCookie('token',
            {
                httpOnly: true,
                secure: false,
                sameSite: "lax",
                maxAge: 24 * 60 * 60 * 1000
            }
        );

        return res.status(200).json({
            message: "Logout successfully"
        })

    } catch (error: any) {
        return next(error);
    }
}

export const getAdminProfile = (req: Request, res: Response, next: NextFunction) => {
    try {
        if (!req.user) {
            return next(throwError("Unauthorized", 401));
        }

        return res.status(200).json({
            message: "User fetched successfully",
            user: req.user
        });
    } catch (error: any) {
        return next(error);
    }
}