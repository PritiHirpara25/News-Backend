import { Router } from "express";
import * as AuthController from "../../controller/admin/auth.controller.js"
import { authMiddleware } from "../../middleware/auth.middleware.js";
import authValidation from "../../validations/auth.validation.js";
import validationMiddleware from "../../middleware/validation.middleware.js";

const authRouter: Router = Router();

// Admin Login
authRouter.post("/login", authValidation, validationMiddleware, AuthController.adminLogin);

// Protected Auth Routes
authRouter.use(authMiddleware)

// Admin Logout
authRouter.post("/logout", AuthController.logout);

// Get Admin Profile
authRouter.get("/me", AuthController.getAdminProfile);

export default authRouter;