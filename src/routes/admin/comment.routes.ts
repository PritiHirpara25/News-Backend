import { Router } from "express";
import * as commentController from '../../controller/admin/comment.controller.js'

const commentRouter: Router = Router();

// Get all users
commentRouter.get('/', commentController.getAllComment)

// update user
commentRouter.put('/:id', commentController.updateComment);

// delete user
commentRouter.delete('/:id', commentController.deleteComment);

export default commentRouter;