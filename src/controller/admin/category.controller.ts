import { NextFunction, type Request, type Response } from "express";
import Category from "../../models/category.model.js";
import mongoose from "mongoose";
import throwError from "../../utils/throwError.js";

export const getAllCategory = async (req: Request, res: Response, next: NextFunction) => {
    try {

        const categories = await Category.find();

        return res.status(200).json({
            message: "Category fetched successfully",
            categories
        });

    } catch (error: any) {
        return next(error);
    }
}

export const addCategory = async (req: Request, res: Response, next: NextFunction) => {
    try {

        const { name, description } = req.body;

        if (!name) {
            return next(throwError("Name is required", 400));
        }

        const category = await Category.create({
            name,
            description
        });

        return res.status(201).json({
            message: "Category created successfully",
            category
        });

    } catch (error: any) {

        // Duplicate name
        if (error.code === 11000) {
            return next(throwError("name already exists", 409));
        }

        return next(error);
    }
}

export const updateCategory = async (req: Request, res: Response, next: NextFunction) => {
    try {

        const { id } = req.params;

        if (typeof id !== "string" || !mongoose.Types.ObjectId.isValid(id)) {
            return next(throwError("Invalid user ID", 400));
        }

        const { name, description } = req.body;

        if (!name) {
            return next(throwError("Name is required", 400));
        }

        const category = await Category.findById(id);

        if (!category) {
            return next(throwError("Category not found!", 404));
        }

        category.name = name;
        category.description = description;

        await category.save();

        return res.status(200).json({
            message: "Category updated successfully!",
            category
        });

    } catch (error: any) {

        // Duplicate name
        if (error.code === 11000) {
            return next(throwError("name already exists", 409));
        }

        return next(error);
    }
}

export const deleteCategory = async (req: Request, res: Response, next: NextFunction) => {
    try {

        const { id } = req.params;

        if (typeof id !== "string" || !mongoose.Types.ObjectId.isValid(id)) {
            return next(throwError("Invalid user ID", 400));
        }

        const category = await Category.findOneAndDelete({ _id: id });

        if (!category) {
            return next(throwError("Category not found!", 404));
        }

        return res.status(200).json({
            message: "Category deleted successfully!"
        })

    } catch (error: any) {
        return next(error);
    }
}