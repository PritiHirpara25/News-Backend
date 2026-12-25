import { Router } from "express";
import * as CommentController from "../../controller/public/comment.controller.js";

const publicCommentRoutes: Router = Router();

// Add comment to an article
publicCommentRoutes.post("/:articleId", CommentController.addComment);

export default publicCommentRoutes;