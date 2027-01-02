import { NextFunction, type Request, type Response } from "express";
import throwError from "../../utils/throwError.js";
import Comment from "../../models/comment.model.js";

export const addComment = async (req: Request, res: Response, next: NextFunction) => {
    try {

        const { name, email, content } = req.body;
        const { articleId } = req.params as { articleId: string };

        // Basic validation
        if (!name || !email || !content) {
            return next(throwError("All required fields must be provided", 400));
        }

        const comment = await Comment.create({
            name,
            email,
            content,
            article: articleId
        });

        return res.status(201).json({
            message: "Comment created successfully",
            comment
        });

    } catch (error) {
        return next(error);
    }
}