import { Router } from "express";
import * as articleController from '../../controller/admin/article.controller.js'
import upload from "../../middleware/upload.middleware.js";

const articleRouter: Router = Router();

// Get all users
articleRouter.get('/', articleController.getAllArticles)

// create user
articleRouter.post('/', upload.single("image"), articleController.addArticle);

// update user
articleRouter.put('/:id', upload.single("image"), articleController.updateArticle);

// delete user
articleRouter.delete('/:id', articleController.deleteArticle);

export default articleRouter;