// What a Review object should look like. 
export interface Review {
    id: number;
    game: string;
    username: string;
    rating: number;
    comment: string;
    user: {
        clerkId: string;
    } | null;
}