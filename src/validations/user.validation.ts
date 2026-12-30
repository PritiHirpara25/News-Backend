import { body } from "express-validator";

export const createUserValidation = [
    body("fullname")
        .trim()
        .notEmpty().withMessage("Fullname is required").bail()
        .isLength({ min: 5, max: 25 }).withMessage("Fullname must be between 5 to 25 character"),

    body("username")
        .trim()
        .notEmpty().withMessage("Username is required").bail()
        .matches(/^\S+$/).withMessage("Username must not contain spaces").bail()
        .isLength({ min: 5, max: 12 }).withMessage("Username must be between 5 to 12 character"),

    body("password")
        .notEmpty().withMessage("Password is required").bail()
        .isLength({ min: 5, max: 12 }).withMessage("Password must be between 5 to 12 character"),

    body("role")
        .trim()
        .notEmpty().withMessage("Role is required").bail()
        .isIn(['author', 'admin']).withMessage("Role must be author or admin")
];

export const updateUserValidation = [
    body("fullname")
        .trim()
        .notEmpty().withMessage("Fullname is required").bail()
        .isLength({ min: 5, max: 25 }).withMessage("Fullname must be between 5 to 25 character"),

    body("password")
        .optional({ checkFalsy: true }).bail()
        .isLength({ min: 5, max: 12 }).withMessage("Password must be between 5 to 12 character"),

    body("role")
        .trim()
        .notEmpty().withMessage("Role is required").bail()
        .isIn(['author', 'admin']).withMessage("Role must be author or admin")

];