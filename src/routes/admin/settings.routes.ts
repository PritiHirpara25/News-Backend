import { Router } from "express";
import * as SettingsController from "../../controller/admin/settings.controller.js";

const settingRouter: Router = Router();

settingRouter.get("/", SettingsController.getSettings);

settingRouter.put("/", SettingsController.updateSettings);

export default settingRouter;