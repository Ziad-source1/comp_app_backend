// Router bta3 el verification_doc
import { Router } from "express";
import * as verification_docService from "./verification_doc.service.js";

const router = Router();

router.get("/search", verification_docService.searchverification_doc); // verification_docsearch
router.get("/", verification_docService.getverification_doc);
router.post("/", verification_docService.createverification_doc);
router.delete("/", verification_docService.deleteverification_doc);
router.put("/", verification_docService.updateverification_doc);

export default router;