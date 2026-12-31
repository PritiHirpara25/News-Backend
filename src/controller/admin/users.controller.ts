import { NextFunction, type Request, type Response } from "express";
import User from "../../models/users.model.js";
import mongoose from "mongoose";
import throwError from "../../utils/throwError.js";
import Articles from "../../models/article.model.js";

export const getAllUsers = async (req: Request, res: Response, next: NextFunction) => {
    try {

        const users = await User.find();

        return res.status(200).json({
            message: "User fetched successfully",
            users
        });


    } catch (error: any) {
        return next(error);
    }
}

export const addUser = async (req: Request, res: Response, next: NextFunction) => {
    try {

        const { fullname, username, password, role } = req.body;

        // Basic validation
        if (!fullname || !username || !password) {
            return next(throwError("All required fields must be provided", 400));
        }

        const user = await User.create({
            fullname,
            username,
            password,
            role
        });

        return res.status(201).json({
            message: "User created successfully",
            user
        });

    } catch (error: any) {

        // Duplicate username
        if (error.code === 11000) {
            return next(throwError("Username already exists", 409));
        }

        return next(error)
    }
}

export const updateUser = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const { id } = req.params;

        if (typeof id !== "string" || !mongoose.Types.ObjectId.isValid(id)) {
            return next(throwError("Invalid user ID", 400));
        }

        const { fullname, password, role } = req.body;

        if (!fullname || !role) {
            return next(throwError("Full name and role are required", 400))
        }

        const user = await User.findById(id);

        if (!user) {
            return next(throwError("User not found!", 404));
        }

        user.fullname = fullname;
        user.role = role;

        if (typeof password === "string" && password.trim()) {
            user.password = password;
        }

        await user.save();

        return res.status(200).json({
            message: "User updated successfully!",
            user
        });

    } catch (error: any) {
        // Duplicate username
        if (error.code === 11000) {
            return next(throwError("Username already exists", 409));
        }

        return next(error)
    }
}

export const deleteUser = async (req: Request, res: Response, next: NextFunction) => {
    try {

        const { id } = req.params;

        if (typeof id !== "string" || !mongoose.Types.ObjectId.isValid(id)) {
            return next(throwError("Invalid user ID", 400));
        }

        const user = await User.findById(id);

        if (!user) {
            return next(throwError("User not found", 404));
        }

        const article = await Articles.findOne({ author: id });

        if (article) {
            return next(throwError("This User is associated with an article", 400));
        }

        await user.deleteOne();

        return res.status(200).json({
            message: "User deleted successfully!"
        })

    } catch (error: any) {
        return next(error)
    }
}