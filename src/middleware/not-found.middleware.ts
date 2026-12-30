import { NextFunction, Request, Response } from "express";

const notFoundMiddleware = (req: Request, res: Response, next: NextFunction) => {

    res.status(404).json({
        success: false,
        message: `Route not found: ${req.originalUrl}`
    })

}

export default notFoundMiddleware;