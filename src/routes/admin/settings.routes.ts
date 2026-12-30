import { Router } from "express";
import * as SettingsController from "../../controller/admin/settings.controller.js";
import upload from "../../middleware/upload.middleware.js";

const settingRouter: Router = Router();

settingRouter.get("/", SettingsController.getSettings);

settingRouter.put("/", upload.single("website_logo"), SettingsController.updateSettings);

export default settingRouter;