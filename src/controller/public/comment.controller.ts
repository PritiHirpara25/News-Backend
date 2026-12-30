import { NextFunction, type Request, type Response } from "express";

export const addComment = (req: Request, res: Response, next: NextFunction) => {
    try {

    } catch (error) {
        return next(error);
    }
}