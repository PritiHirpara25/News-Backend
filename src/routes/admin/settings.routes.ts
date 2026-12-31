import { Router } from "express";
import * as SettingsController from "../../controller/admin/settings.controller.js";
import upload from "../../middleware/upload.middleware.js";
import validationMiddleware from "../../middleware/validation.middleware.js";
import { settingsValidation } from "../../validations/settings.validation.js";

const settingRouter: Router = Router();

settingRouter.get("/", SettingsController.getSettings);

settingRouter.put("/", upload.single("website_logo"), settingsValidation, validationMiddleware, SettingsController.updateSettings);

export default settingRouter;