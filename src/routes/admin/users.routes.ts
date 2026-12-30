import { Router } from "express";
import * as UsersController from '../../controller/admin/users.controller.js';
import validationMiddleware from "../../middleware/validation.middleware.js";
import { createUserValidation, updateUserValidation } from "../../validations/user.validation.js";

const usersRouter: Router = Router();

// Get all users
usersRouter.get('/', UsersController.getAllUsers)

// create user
usersRouter.post('/', createUserValidation, validationMiddleware, UsersController.addUser);

// update user
usersRouter.put('/:id', updateUserValidation, validationMiddleware, UsersController.updateUser);

// delete user
usersRouter.delete('/:id', UsersController.deleteUser);

export default usersRouter;