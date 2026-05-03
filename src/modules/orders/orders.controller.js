// Router bta3 el orders
import { Router } from "express";
import * as ordersService from "./orders.service.js";

const router = Router();

router.get("/search", ordersService.searchorders); // orderssearch
router.get("/", ordersService.getorders);
router.post("/", ordersService.createorders);
router.delete("/", ordersService.deleteorders);
router.put("/", ordersService.updateorders);

export default router;