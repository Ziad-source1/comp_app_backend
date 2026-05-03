
import { Router } from "express";
import * as authService from "./auth.service.js";

const router = Router();

router.post("/register", authService.register);
router.post("/login", authService.login);
// router.get("/me/:id", authService.me); // /auth/me/1

export default router;
