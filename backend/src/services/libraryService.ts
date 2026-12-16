import { prisma } from "../lib/prisma.js";
import type { LibraryGameInput } from "../validation/libraryValidation.js";

// Find an existing user or create a new user using their Clerk ID.
async function findOrCreateUser(clerkId: string) {
  return prisma.user.upsert({
    where: { clerkId },
    update: {},
    create: { clerkId },
  });
}

export const libraryService = {

  // Retrieve games belonging to the logged-in user.
  async getGames(clerkId: string) {
    const user = await findOrCreateUser(clerkId);

    const entries = await prisma.libraryEntry.findMany({
      where: {
        userId: user.id,
      },
      include: {
        game: true,
      },
    });

    return entries.map((entry) => ({
      id: entry.id,
      title: entry.game.title,
      genre: entry.game.genre,
      status: entry.status,
    }));
  },

  // Add a game to the logged-in user's library.
  async addGame(data: LibraryGameInput, clerkId: string) {
    const user = await findOrCreateUser(clerkId);

    let game = await prisma.game.findFirst({
      where: {
        title: data.title.trim(),
      },
    });

    if (!game) {
      game = await prisma.game.create({
        data: {
          title: data.title.trim(),
          genre: data.genre.trim(),
          description: "Added from Game Library",
          userId: user.id,
        },
      });
    }

    // Check whether the user already has this game.
    const existing = await prisma.libraryEntry.findFirst({
      where: {
        gameId: game.id,
        userId: user.id,
      },
    });

    if (existing) {
      return null;
    }

    const entry = await prisma.libraryEntry.create({
      data: {
        gameId: game.id,
        userId: user.id,
        status: data.status,
      },
    });

    return {
      id: entry.id,
      title: game.title,
      genre: game.genre,
      status: entry.status,
    };
  },

  // Update the installation status of the user's own game.
  async updateGameStatus(
    id: number,
    status: string,
    clerkId: string
  ) {
    const user = await findOrCreateUser(clerkId);

    const result = await prisma.libraryEntry.updateMany({
      where: {
        id,
        userId: user.id,
      },
      data: {
        status,
      },
    });

    if (result.count === 0) {
      return null;
    }

    return prisma.libraryEntry.findFirst({
      where: {
        id,
        userId: user.id,
      },
    });
  },

  // Remove a game from the user's own library.
  async removeGame(id: number, clerkId: string) {
    const user = await findOrCreateUser(clerkId);

    const result = await prisma.libraryEntry.deleteMany({
      where: {
        id,
        userId: user.id,
      },
    });

    return result.count > 0;
  },
};