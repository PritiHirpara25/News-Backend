import { Router } from "express";
import * as articleController from '../../controller/admin/article.controller.js'
import upload from "../../middleware/upload.middleware.js";
import { articleValidation } from "../../validations/article.validation.js";
import { validationResult } from "express-validator";
import validationMiddleware from "../../middleware/validation.middleware.js";

const articleRouter: Router = Router();

// Get all users
articleRouter.get('/', articleController.getAllArticles)

// create user
articleRouter.post('/', upload.single("image"), articleValidation, validationMiddleware, articleController.addArticle);

// update user
articleRouter.put('/:id', upload.single("image"), articleValidation, validationMiddleware, articleController.updateArticle);

// delete user
articleRouter.delete('/:id', articleController.deleteArticle);

export default articleRouter;