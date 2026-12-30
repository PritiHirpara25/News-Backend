import { ErrorRequestHandler } from "express";

const errorMiddleware: ErrorRequestHandler = (err, req, res, next) => {

    console.log(err.status);

    const statusCode = typeof err.statusCode === "number" && err.statusCode >= 400 && err.statusCode <= 599 ? err.statusCode : 500;

    return res.status(statusCode).json({
        secure: false,
        message: statusCode === 500 ? "Internal server error" : err.message
    })

}

export default errorMiddleware;