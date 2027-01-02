import { NextFunction, type Request, type Response } from "express";
import Articles from "../../models/article.model.js";
import Category from "../../models/category.model.js";
import throwError from "../../utils/throwError.js";
import Settings from "../../models/settings.model.js";
import Comment from "../../models/comment.model.js";

export const getAllNews = async (req: Request, res: Response, next: NextFunction) => {
    try {

        const page = Number(req.query.page) || 1;
        const limit = Number(req.query.limit) || 10;
        const skip = (page - 1) * limit;
        const totalNews = await Articles.countDocuments();
        const totalPages = Math.ceil(totalNews / limit);

        const news = await Articles.find()
            .populate("author", 'fullname')
            .populate("category", { "name": 1, "slug": 1 })
            .sort({ createdAt: -1 })
            .skip(skip)
            .limit(limit);

        const latestNews = await Articles.find()
            .populate("author", 'fullname')
            .populate("category", { "name": 1, "slug": 1 })
            .sort({ createdAt: -1 })
            .limit(5);

        const categoriesInUse = await Articles.distinct("category");
        const categories = await Category.find({ '_id': { $in: categoriesInUse } })

        const settings = await Settings.findOne();

        return res.status(200).json({
            message: "News fetched successfully",
            news,
            categories,
            latestNews,
            settings,
            pagination: {
                currentPage: page,
                totalPages,
                totalNews,
                limit
            }
        })

    } catch (error) {
        return next(error);
    }
}

export const searchNews = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const searchQuery = req.query.search;

        if (typeof searchQuery !== "string" || !searchQuery.trim()) {
            return res.status(400).json({
                message: "Search query is required"
            });
        }

        const news = await Articles.find({
            $or: [
                { title: { $regex: searchQuery, $options: "i" } },
                { content: { $regex: searchQuery, $options: "i" } }
            ]
        }).populate("author", 'fullname')
            .populate("category", { "name": 1, "slug": 1 })
            .sort({ createdAt: -1 });

        return res.status(200).json({
            message: "Search results fetched successfully",
            news,
        });

    } catch (error) {
        return next(error);
    }
}

export const getNewsByCategory = async (req: Request, res: Response, next: NextFunction) => {
    try {

        const { name } = req.params;

        const category = await Category.findOne({ slug: name });

        if (!category) {
            return throwError("Category not found", 404);
        }

        const page = Number(req.query.page) || 1;
        const limit = Number(req.query.limit) || 10;
        const skip = (page - 1) * limit;
        const totalNews = await Articles.countDocuments({ category: category._id });
        const totalPages = Math.ceil(totalNews / limit);

        const news = await Articles.find({ category: category._id })
            .populate("author", 'fullname')
            .populate("category", { "name": 1, "slug": 1 })
            .sort({ createdAt: -1 })
            .skip(skip)
            .limit(limit);

        return res.status(200).json({
            message: "Category news fetched successfully",
            news,
            pagination: {
                currentPage: page,
                totalPages,
                totalNews,
                limit
            }
        })

    } catch (error) {
        return next(error);
    }
}

export const getNewsByAuthor = async (req: Request, res: Response, next: NextFunction) => {
    try {

        const { id } = req.params;

        const page = Number(req.query.page) || 1;
        const limit = Number(req.query.limit) || 10;
        const skip = (page - 1) * limit;
        const totalNews = await Articles.countDocuments({ author: id });
        const totalPages = Math.ceil(totalNews / limit);

        const news = await Articles.find({ author: id })
            .populate("author", 'fullname')
            .populate("category", { "name": 1, "slug": 1 })
            .sort({ createdAt: -1 })
            .skip(skip)
            .limit(limit);

        return res.status(200).json({
            message: "Author news fetched successfully",
            news,
            pagination: {
                currentPage: page,
                totalPages,
                totalNews,
                limit
            }
        })

    } catch (error) {
        return next(error);
    }
}

export const getSingleNews = async (req: Request, res: Response, next: NextFunction) => {
    try {

        const { id } = req.params;

        const news = await Articles.findOne({ _id: id })
            .populate("author", 'fullname')
            .populate("category", { "name": 1, "slug": 1 });

        const comments = await Comment.find({ article: news?._id, status: "approved" });

        return res.status(200).json({
            message: "news fetched successfully",
            news,
            comments
        })

    } catch (error) {
        return next(error);
    }
}