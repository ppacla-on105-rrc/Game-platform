import { gameLibraryRepo } from "../repositories/gameLibraryRepo";
import type { LibraryGame } from "../types/LibraryGame";

export const gameLibraryService = {

  // Retrieve the logged-in user's library games.
  async getGames(token: string): Promise<LibraryGame[]> {
    return gameLibraryRepo.getAll(token);
  },

  // Validate and add a new game.
  async addGame(
    title: string,
    genre: string,
    status: string,
    token: string
  ): Promise<LibraryGame> {
    if (!title.trim() || !genre.trim() || !status.trim()) {
      throw new Error("Please fill in all fields.");
    }

    if (
      status !== "Installed" &&
      status !== "Not Installed"
    ) {
      throw new Error("Please select a valid status.");
    }

    // Prevent duplicate games in the user's library.
    const games = await gameLibraryRepo.getAll(token);

    const duplicate = games.some(
      (game) =>
        game.title.toLowerCase() ===
        title.trim().toLowerCase()
    );

    if (duplicate) {
      throw new Error("This game is already in your library.");
    }

    return gameLibraryRepo.add({
      title: title.trim(),
      genre: genre.trim(),
      status,
    }, token);
  },

  // Update a game's installation status.
  async updateGameStatus(
    id: number,
    status: string,
    token: string
  ): Promise<void> {
    if (
      status !== "Installed" &&
      status !== "Not Installed"
    ) {
      throw new Error("Please select a valid status.");
    }

    await gameLibraryRepo.updateStatus(id, status, token);
  },

  // Remove a game from the user's library.
  async removeGame(
    id: number,
    token: string
  ): Promise<void> {
    await gameLibraryRepo.delete(id, token);
  },
};