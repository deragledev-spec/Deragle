import express from "express";
import {getPulse,getEntities} from "../controllers/pulseController.js";

const router = express.Router();

router.get("/articles",getPulse);
router.get("/entities",getEntities)

export default router;