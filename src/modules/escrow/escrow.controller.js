// Router bta3 el escrow
import { Router } from "express";
import * as escrowService from "./escrow.service.js";

const router = Router();

router.get("/search", escrowService.searchescrow); // escrowsearch
router.get("/", escrowService.getescrow);
router.post("/", escrowService.createescrow);
router.delete("/", escrowService.deleteescrow);
router.put("/", escrowService.updateescrow);

export default router;