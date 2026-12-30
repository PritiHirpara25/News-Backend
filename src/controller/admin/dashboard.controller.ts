import { type Request, type Response } from "express";
import Articles from "../../models/article.model.js";
import Category from "../../models/category.model.js";
import User from "../../models/users.model.js";

export const getDashboard = async (req: Request, res: Response) => {
    try {
        let articleCount;

        if (!req.user) {
            return res.status(401).json({
                message: "Unauthorized"
            });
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
        return res.status(500).json({
            message: error.message
        });
    }
}