// Router bta3 el user
import { Router } from "express";
import * as userService from "./user.service.js";

const router = Router();

router.get("/search", userService.searchUsers); // usersearch
router.get("/", userService.getUsers);
router.post("/", userService.createUser);
router.delete("/", userService.deleteUser);
router.put("/", userService.updateUser);

export default router;