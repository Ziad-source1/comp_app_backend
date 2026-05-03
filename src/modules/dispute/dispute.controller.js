// Router bta3 el escrow
import { Router } from "express";
import * as disputeService from "./dispute.service.js";

const router = Router();

router.get("/search", disputeService.searchdispute); // disputesearch
router.get("/", disputeService.getdispute);
router.post("/", disputeService.createdispute);
router.delete("/", disputeService.deletedispute);
router.put("/", disputeService.updatedispute);

export default router;