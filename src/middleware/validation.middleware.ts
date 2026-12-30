import { NextFunction, Request, Response } from "express";
import { validationResult } from "express-validator";

const validationMiddleware = (req: Request, res: Response, next: NextFunction) => {

    const errors = validationResult(req);

    if (!errors.isEmpty()) {

        const formattedError: any = {};

        errors.array().forEach((error: any) => {
            formattedError[error.path] = error.msg;
        })

        return res.status(422).json({
            success: false,
            message: "Validation failed",
            errors: formattedError
        });
    }

    next();

}

export default validationMiddleware;