import { body } from "express-validator";

export const categoryValidation = [
    body("name")
        .trim()
        .notEmpty().withMessage("Category Name is required").bail()
        .isLength({ min: 3, max: 12 }).withMessage("Category Name must be between 3 to 12 character"),

    body("description")
        .isLength({ max: 100 }).withMessage("Description must be atleast 100 character"),

];