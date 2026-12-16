// Uses Prisma to communicate with PostgreSQL.
import { prisma } from "../lib/prisma.js";

// Information required to create or update a review.
type ReviewData = {
    game: string;
    username: string;
    rating: number;
    comment: string;
    userId?: number;
};

export const reviewRepository = {
    // Retrieve all reviews, including their owner's Clerk ID.
    getAll() {
        return prisma.review.findMany({
            orderBy: {
                id: "asc"
            },
            include: {
                user: {
                    select: {
                        clerkId: true
                    }
                }
            }
        });
    },

    // Retreive one review by ID, including its owner.
    getById(id: number) {
        return prisma.review.findUnique({
            where: { id },
            include: {
                user: {
                    select: {
                        clerkId: true
                    }
                }
            }
        });
    },

    // Find an existing user or create one using their Clerk ID.
    findOrCreateUser(clerkId: string) {
        return prisma.user.upsert({
            where: { clerkId },
            update: {},
            create: { clerkId }
        });
    },

    // Create a review.
    create(data: ReviewData) {
        return prisma.review.create({
            data,
            include: {
                user: {
                    select: {
                        clerkId: true
                    }
                }
            }
        });
    },

    // Update an existing review.
    update(id: number, data: ReviewData) {
        return prisma.review.update({
            where: { id },
            data,
            include: {
                user: {
                    select: {
                        clerkId: true
                    }
                }
            }
        });
    },

    // Delete a review.
    delete(id: number) {
        return prisma.review.delete({
            where: { id }
        });
    }
};