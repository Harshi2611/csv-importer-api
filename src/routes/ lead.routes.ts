import { Router } from "express";

import { importCSV, previewCSV } from "../controllers/lead.controller";
import { uploadCSV } from "../middlewares/upload.middleware";

const router = Router();

router.post("/preview", uploadCSV.single("file"), previewCSV);
router.post("/:uploadId/import", importCSV);
export default router;
