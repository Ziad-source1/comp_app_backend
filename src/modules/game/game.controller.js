import { Router } from "express";
import * as gameService from "./game.service.js";

const router = Router();

router.get("/search", gameService.searchgame); 
router.get("/all", gameService.getallgames); 
router.get("/", gameService.getgame);
router.post("/", gameService.creategame);
router.delete("/", gameService.deletegame);
router.put("/", gameService.updategame);

export default router;