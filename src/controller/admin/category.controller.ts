import { type Request, type Response } from "express";
import Category from "../../models/category.model.js";
import mongoose from "mongoose";

export const getAllCategory = async (req: Request, res: Response) => {
    try {

        const categories = await Category.find();

        return res.status(200).json({
            message: "Category fetched successfully",
            categories
        });

    } catch (error: any) {
        return res.status(500).json({
            message: error.message
        });
    }
}

export const addCategory = async (req: Request, res: Response) => {
    try {

        const { name, description } = req.body;

        if (!name) {
            return res.status(400).json({
                message: "Name is required"
            });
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
            return res.status(409).json({
                message: "name already exists"
            });
        }

        return res.status(500).json({
            message: error.message
        });
    }
}

export const updateCategory = async (req: Request, res: Response) => {
    try {

        const { id } = req.params;

        if (typeof id !== "string" || !mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({
                message: "Invalid user ID"
            });
        }

        const { name, description } = req.body;

        if (!name) {
            return res.status(400).json({
                message: "Name is required"
            });
        }

        const category = await Category.findById(id);

        if (!category) {
            return res.status(404).json({
                message: "Category not found!"
            })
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
            return res.status(409).json({
                message: "name already exists"
            });
        }

        return res.status(500).json({
            message: error.message
        });
    }
}

export const deleteCategory = async (req: Request, res: Response) => {
    try {

        const { id } = req.params;

        if (typeof id !== "string" || !mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({
                message: "Invalid user ID"
            });
        }

        const category = await Category.findOneAndDelete({ _id: id });

        if (!category) {
            return res.status(404).json({
                message: "Category not found!"
            })
        }

        return res.status(200).json({
            message: "Category deleted successfully!"
        })

    } catch (error: any) {
        return res.status(500).json({
            message: error.message
        });
    }
}