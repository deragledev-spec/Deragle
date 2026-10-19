import express from "express";

import {
  getTrendingArticles,
  getExploreArticles
} from "../controllers/homeController.js";

const router = express.Router();

router.get("/entities/trendingArticles",getTrendingArticles);
router.get("/entities/articles",getExploreArticles);

export default router;
