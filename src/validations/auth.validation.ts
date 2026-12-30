import { body } from "express-validator";

const authValidation = [
    body('username')
        .trim()
        .notEmpty().withMessage("Username is required").bail()
        .matches(/^\S+$/).withMessage("Username must not contain spaces").bail()
        .isLength({ min: 5, max: 12 }).withMessage("Username must be between 5 to 12 character"),

    body("password")
        .notEmpty().withMessage("Password is required").bail()
        .isLength({ min: 5, max: 12 }).withMessage("Password must be between 5 to 12 character"),
]

export default authValidation;