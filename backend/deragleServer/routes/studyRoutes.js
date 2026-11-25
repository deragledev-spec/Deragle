import express from "express";

import { 
    getpyqs,
    getSublist
} from "../controllers/studyController.js";

const router = express.Router();

router.get("/pyqs",getpyqs);
router.get("/pyqs/sublist",getSublist);

export default router;