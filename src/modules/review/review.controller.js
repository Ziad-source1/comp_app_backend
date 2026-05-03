// Router bta3 el review
import { Router } from "express";
import * as reviewService from "./review.service.js";

const router = Router();

router.get("/search", reviewService.searchReviews); // reviewsearch
router.get("/", reviewService.getReviews);
router.post("/", reviewService.createReview);
router.delete("/", reviewService.deleteReview);
router.put("/", reviewService.updateReview);

export default router;