import { Router } from "express";
import * as articleController from '../../controller/admin/article.controller.js'

const articleRouter: Router = Router();

// Get all users
articleRouter.get('/', articleController.getAllArticle)

// create user
articleRouter.post('/', articleController.addArticle);

// update user
articleRouter.put('/:id', articleController.updateArticle);

// delete user
articleRouter.delete('/:id', articleController.deleteArticle);

export default articleRouter;