import { Router } from "express";
import * as categoryController from '../../controller/admin/category.controller.js'

const categoryRouter: Router = Router();

// Get all users
categoryRouter.get('/', categoryController.getAllCategory)

// create user
categoryRouter.post('/', categoryController.addCategory);

// update user
categoryRouter.put('/:id', categoryController.updateCategory);

// delete user
categoryRouter.delete('/:id', categoryController.deleteCategory);

export default categoryRouter;