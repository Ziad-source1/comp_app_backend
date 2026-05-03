// Router bta3 el seller
import { Router } from "express";
import * as sellersService from "./sellers.service.js";

const router = Router();

router.get("/search", sellersService.searchSellers); // sellersearch
router.get("/", sellersService.getSellers);
router.post("/", sellersService.createSellers);
router.delete("/", sellersService.deleteSellers);
router.put("/", sellersService.updateSellers);

export default router;