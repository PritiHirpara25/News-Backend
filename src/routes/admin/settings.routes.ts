import { Router } from "express";
import * as SettingsController from "../../controller/admin/settings.controller.js";

const settingRouter: Router = Router();

settingRouter.post("/", SettingsController.updateSettings);

export default settingRouter;