import { NextFunction, type Request, type Response } from "express";
import Articles from "../../models/article.model.js";
import Category from "../../models/category.model.js";
import User from "../../models/users.model.js";
import throwError from "../../utils/throwError.js";

export const getDashboard = async (req: Request, res: Response, next: NextFunction) => {
    try {
        let articleCount;

        if (!req.user) {
            return next(throwError("Unauthorized", 401));
        }

        if (req.user.role === 'admin') {
            articleCount = await Articles.countDocuments();
        } else {
            articleCount = await Articles.countDocuments({ author: req.user._id });
        }

        const categoryCount = await Category.countDocuments();
        const userCount = await User.countDocuments();

        return res.status(200).json({
            articleCount,
            categoryCount,
            userCount
        })

    } catch (error: any) {
        return next(error);
    }
}