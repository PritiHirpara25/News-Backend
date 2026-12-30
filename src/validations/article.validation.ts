import { body } from "express-validator";

export const articleValidation = [
    body("title")
    .trim()
        .notEmpty().withMessage("Title is required").bail()
        .isLength({ min: 7, max: 50 }).withMessage("Title must be 7 to 50 characters long"),

    body("content")
        .trim()
        .notEmpty().withMessage("Content is required").bail()
        .isLength({ min: 50, max: 1500 }).withMessage("Content must be between 50 to 1500 characters."),

    body("category")
        .trim()
        .notEmpty().withMessage("Category is required")
];