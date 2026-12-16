// Defines the API endpoints.
import { Router } from "express";
import { requireAuth } from "@clerk/express";
import { 
    getReviews, 
    getReview,  
    addReview,
    updateReview,
    deleteReview
} from "../controllers/reviewController.js";
import { validateReview } from "../middleware/validateReview.js";

const router = Router();

// Public routes
router.get("/reviews", getReviews);
router.get("/reviews/:id", getReview);

// Protected routes
router.post("/reviews", requireAuth(), validateReview, addReview);
router.put("/reviews/:id", requireAuth(), validateReview, updateReview);
router.delete("/reviews/:id", requireAuth(), deleteReview);

export default router;