// This hook manages the review state and handles asynchronous operations.
import { useEffect, useState } from "react";
import { useAuth } from "@clerk/react";
import type { Review } from "../types/Review";
import { reviewService, type ReviewDraft } from "../services/reviewService";

export function useGameReviews() {
    const { getToken } = useAuth();

    const [reviews, setReviews] = useState<Review[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    // Load reviews from the back-end.
    useEffect(() => {
        const loadReviews = async () => {
            try {
                const data = await reviewService.getReviews();
                setReviews(data);
            } catch (error) {
                setError(
                    error instanceof Error
                    ? error.message
                    : "Failed to load reviews."
                );
            } finally {
                setLoading(false);
            }
        };

        void loadReviews();
    }, []);

    // Add a review.
    async function addReview(draft: ReviewDraft) {
        const token = await getToken();

        if (!token) {
            throw new Error("Sign in required.");
        }
        
        await reviewService.addReview(draft, token);

        const data = await reviewService.getReviews();
        setReviews(data);
    }

    // Update a review.
    async function updateReview(id: number, draft: ReviewDraft) {
        const token = await getToken();
        
        if (!token) {
            throw new Error("Sign in required.");
        }

        const updateReview = await reviewService.updateReview(id, draft, token);

        const data = await reviewService.getReviews();
        setReviews(data);

        return updateReview;
    }

    // Delete a review.
    async function removeReview(id: number) {
        const token = await getToken();
        
        if (!token) {
            throw new Error("Sign in required.");
        }

        await reviewService.removeReview(id, token);

        const data = await reviewService.getReviews();
        setReviews(data);
    }

    return {
        reviews,
        loading,
        error,
        addReview,
        updateReview,
        removeReview
    };
}