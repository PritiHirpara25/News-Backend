import { Router } from "express";
import * as AuthController from "../../controller/admin/auth.controller.js"

const authRouter: Router = Router();

// Admin Login
authRouter.post("/login", AuthController.adminLogin);

// Admin Logout
authRouter.post("/logout", AuthController.logout);

// Get Admin Profile
authRouter.get("/me", AuthController.getAdminProfile);

export default authRouter;