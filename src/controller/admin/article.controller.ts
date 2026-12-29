import { type Request, type Response } from "express";
import { uploadImage } from "../../utils/cloudinary.js";
import Articles from "../../models/article.model.js";
import Category from "../../models/category.model.js";
import mongoose from "mongoose";
import cloudinary from "../../config/cloudinary.js";

export const getAllArticles = async (req: Request, res: Response) => {
    try {

        if (!req.user) {
            return res.status(401).json({
                message: "Unauthorized"
            });
        }

        let articles;

        if (req.user?.role === 'admin') {
            articles = await Articles.find()
                .populate('category', 'name')
                .populate('author', 'fullname');
        } else {
            articles = await Articles.find({ author: req.user?._id })
                .populate('category', 'name')
                .populate('author', 'fullname');
        }

        return res.status(200).json({
            message: "Articles fetched successfully",
            articles
        });

    } catch (error: any) {
        return res.status(500).json({
            message: error.message
        });
    }
}

export const addArticle = async (req: Request, res: Response) => {
    try {

        const { title, content, category } = req.body;
        const file = req.file;

        if (!title || !content || !category || !file) {
            return res.status(400).json({
                message: "All required fields must be provided"
            });
        }

        if (!req.user) {
            return res.status(401).json({
                message: "Unauthorized"
            });
        }

        const authorId = req.user._id;

        // Validate category ID format
        if (!mongoose.Types.ObjectId.isValid(category)) {
            return res.status(400).json({
                message: "Invalid category ID"
            });
        }

        // Check whether category exists
        const existingCategory = await Category.findById(category);

        if (!existingCategory) {
            return res.status(404).json({
                message: "Category not found"
            });
        }

        // Upload image to Cloudinary
        const result = await uploadImage(file.buffer);

        const article = await Articles.create({
            title,
            content,
            category,
            author: authorId,
            image: {
                url: result.secure_url,
                public_id: result.public_id
            }
        })

        return res.status(201).json({
            message: "Article created successfully",
            article
        });

    } catch (error: any) {
        return res.status(500).json({
            message: error.message
        });
    }
}

export const updateArticle = async (req: Request, res: Response) => {
    try {

        const { id } = req.params;

        if (typeof id !== "string" || !mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({
                message: "Invalid article ID"
            });
        }

        const { title, content, category } = req.body;
        const file = req.file;

        if (!title?.trim() || !content?.trim() || !category?.trim()) {
            return res.status(400).json({
                message: "All required fields must be provided"
            });
        }

        if (!req.user) {
            return res.status(401).json({
                message: "Unauthorized"
            });
        }

        // Validate category ID format
        if (!mongoose.Types.ObjectId.isValid(category)) {
            return res.status(400).json({
                message: "Invalid category ID"
            });
        }

        // Check whether category exists
        const existingCategory = await Category.findById(category);

        if (!existingCategory) {
            return res.status(404).json({
                message: "Category not found"
            });
        }

        const article = await Articles.findById(id);

        if (!article) {
            return res.status(404).json({
                message: "Article not found!"
            });
        }

        if (req.user.role !== "admin" && article.author.toString() !== req.user._id.toString()) {
            return res.status(403).json({
                message: "You are not authorized to update this article"
            })
        }

        article.title = title;
        article.content = content;
        article.category = category;

        const oldImagePublicId = article.image?.public_id;

        let newImagePublicId: string | undefined;

        if (file) {
            const result = await uploadImage(file.buffer);
            newImagePublicId = result.public_id;

            article.image = {
                url: result.secure_url,
                public_id: result.public_id
            }

        }

        try {
            await article.save();
        } catch (error) {
            if (newImagePublicId) {
                await cloudinary.uploader.destroy(newImagePublicId);
            }
            throw error;
        }

        if (file && oldImagePublicId && oldImagePublicId !== newImagePublicId) {
            try {
                await cloudinary.uploader.destroy(oldImagePublicId);
            } catch (error) {
                console.error("Failed to delete old image:", error);
            }
        }

        return res.status(200).json({
            message: "Article updated successfully!",
            article
        });

    } catch (error: any) {
        return res.status(500).json({
            message: error.message
        });
    }
}

export const deleteArticle = async (req: Request, res: Response) => {
    try {

        const { id } = req.params;

        if (typeof id !== "string" || !mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({
                message: "Invalid article ID"
            });
        }

        if (!req.user) {
            return res.status(401).json({
                message: "Unauthorized"
            });
        }

        const article = await Articles.findById(id);

        if (!article) {
            return res.status(404).json({
                message: "Article not found!"
            })
        }

        if (req.user.role !== "admin" && article.author.toString() !== req.user._id.toString()) {
            return res.status(403).json({
                message: "You are not authorized to update this article"
            })
        }

        await Articles.findByIdAndDelete(id);

        if (article.image?.public_id) {
            try {
                await cloudinary.uploader.destroy(article.image.public_id);
            } catch (error) {
                console.error("Failed to delete article image: ", error);
            }
        }

        return res.status(200).json({
            message: "Article deleted successfully!"
        })

    } catch (error: any) {
        return res.status(500).json({
            message: error.message
        });
    }
}