import { type Request, type Response } from "express";
import User from "../../models/users.model.js";
import bcrypt from "bcrypt";
import mongoose from "mongoose";

export const getAllUsers = async (req: Request, res: Response) => {
    try {

        const users = await User.find();

        return res.status(200).json({
            message: "User fetched successfully",
            users
        });


    } catch (error: any) {
        return res.status(500).json({
            message: error.message
        });
    }
}

export const addUser = async (req: Request, res: Response) => {
    try {

        const { fullname, username, password, role } = req.body;

        // Basic validation
        if (!fullname || !username || !password) {
            return res.status(400).json({
                message: "All required fields must be provided"
            });
        }

        const hasgesPassword = await bcrypt.hash(password, 10);

        const user = await User.create({
            fullname,
            username,
            password: hasgesPassword,
            role
        });

        return res.status(201).json({
            message: "User created successfully",
            user
        });

    } catch (error: any) {

        // Duplicate username
        if (error.code === 11000) {
            return res.status(409).json({
                message: "Username already exists"
            });
        }

        return res.status(500).json({
            message: error.message
        });
    }
}

export const updateUser = async (req: Request, res: Response) => {
    try {
        const { id } = req.params;

        if (typeof id !== "string" || !mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({
                message: "Invalid user ID"
            });
        }

        const { fullname, username, role } = req.body;

        if (!fullname || !username) {
            return res.status(400).json({
                message: "All required fields must be provided"
            });
        }

        const user = await User.findOneAndUpdate(
            { _id: id },
            { fullname, username, role },
            { new: true, runValidators: true }
        );

        if (!user) {
            return res.status(404).json({
                message: "User not found!"
            });
        }

        return res.status(200).json({
            message: "User updated successfully!",
            user
        });

    } catch (error: any) {
        if (error.code === 11000) {
            return res.status(409).json({
                message: "Username already exists"
            });
        }

        return res.status(500).json({
            message: error.message
        });
    }
}

export const deleteUser = async (req: Request, res: Response) => {
    try {

        const { id } = req.params;

        if (typeof id !== "string" || !mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({
                message: "Invalid user ID"
            });
        }

        const user = await User.findOneAndDelete({
            _id: id
        });

        if (!user) {
            return res.status(404).json({
                message: "User not found!"
            })
        }

        return res.status(200).json({
            message: "User deleted successfully!"
        })

    } catch (error: any) {
        return res.status(500).json({
            message: error.message
        });
    }
}