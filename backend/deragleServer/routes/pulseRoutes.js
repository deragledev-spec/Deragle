import express from "express";
import {
    getPulse,
    getEntities,
    getInitialEntities
} from "../controllers/pulseController.js";

const router = express.Router();

router.get("/articles",getPulse);
router.get("/entities",getEntities)
router.get("/initial/entities",getInitialEntities)

export default router;