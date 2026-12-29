import { type Request, type Response } from "express";
import User from "../../models/users.model.js";
import bcrypt from 'bcrypt';
import jwt from "jsonwebtoken";
import config from "../../config/config.js";

export const adminLogin = async (req: Request, res: Response) => {
    try {

        const { username, password } = req.body;

        if (!username || !password) {
            return res.status(400).json({
                message: "Username and password are required"
            });
        }

        const user = await User.findOne({ username });
        if (!user) {
            return res.status(401).json({
                message: "Invalid username or password"
            })
        }

        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.status(401).json({
                message: "Invalid username or password"
            })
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
        return res.status(500).json({
            message: error.message
        });
    }
}

export const logout = (req: Request, res: Response) => {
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
        return res.status(500).json({
            message: error.message
        });
    }
}

export const getAdminProfile = (req: Request, res: Response) => {
    try {
        if (!req.user) {
            return res.status(401).json({
                message: "Unauthorized"
            });
        }

        return res.status(200).json({
            message: "User fetched successfully",
            user: req.user
        });
    } catch (error: any) {
        return res.status(500).json({
            message: error.message
        });
    }
}