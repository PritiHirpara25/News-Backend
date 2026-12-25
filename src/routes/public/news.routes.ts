import { Router } from "express";
import * as NewsController from '../../controller/public/news.controller.js';

const publicNewsRoutes: Router = Router();

// Get all news
publicNewsRoutes.get("/", NewsController.getAllNews);

// Search news
publicNewsRoutes.get("/search", NewsController.searchNews);

// Get news by category
publicNewsRoutes.get("/category/:name", NewsController.getNewsByCategory);

// Get news by author
publicNewsRoutes.get("/author/:name", NewsController.getNewsByAuthor);

// Get single news
publicNewsRoutes.get("/:slug", NewsController.getSingleNews);

export default publicNewsRoutes;