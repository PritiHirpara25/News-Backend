import { body } from "express-validator";

export const settingsValidation = [
    body("website_title")
        .trim()
        .notEmpty().withMessage("Website title is required").bail()
        .isLength({ min: 3, max: 50 }).withMessage("Website title must be 3 to 50 characters long"),

    body("footer_description")
        .trim()
        .notEmpty().withMessage("Footer description is required").bail()
        .isLength({ min: 10, max: 300 }).withMessage("Footer description must be between 10 to 300 characters.")
];
