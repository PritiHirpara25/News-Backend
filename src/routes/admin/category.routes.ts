import { Router } from "express";
import * as categoryController from '../../controller/admin/category.controller.js'
import { adminMiddleware } from "../../middleware/admin.middleware.js";

const categoryRouter: Router = Router();

// Get all categories (accessible to authenticated authors & admins)
categoryRouter.get('/', categoryController.getAllCategory);

// create category (admin only)
categoryRouter.post('/', adminMiddleware, categoryController.addCategory);

// update category (admin only)
categoryRouter.put('/:id', adminMiddleware, categoryController.updateCategory);

// delete category (admin only)
categoryRouter.delete('/:id', adminMiddleware, categoryController.deleteCategory);

export default categoryRouter;