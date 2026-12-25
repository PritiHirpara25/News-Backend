import { Router } from "express";
import * as UsersController from '../../controller/admin/users.controller.js'

const usersRouter: Router = Router();

// Get all users
usersRouter.get('/', UsersController.getAllUsers)

// create user
usersRouter.post('/', UsersController.addUser);

// update user
usersRouter.put('/:id', UsersController.updateUser);

// delete user
usersRouter.delete('/:id', UsersController.deleteUser);

export default usersRouter;