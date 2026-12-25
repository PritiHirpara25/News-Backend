import { Router } from "express";
import * as DashboardController from '../../controller/admin/dashboard.controller.js'

const dashboardRouter: Router = Router();

dashboardRouter.get("/", DashboardController.getDashboard);

export default dashboardRouter;