import { useEffect, useState } from "react";
import { useAuth } from "@clerk/react";
import { gameLibraryService } from "../services/gameLibraryService";
import type { LibraryGame } from "../types/LibraryGame";

// Convert unknown errors into readable messages.
function getErrorMessage(error: unknown): string {
  if (error instanceof Error) {
    return error.message;
  }

  return "Something went wrong. Please try again.";
}

export function useGameLibrary() {
  const { isLoaded, isSignedIn, getToken } = useAuth();

  const [games, setGames] = useState<LibraryGame[]>([]);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);

  // Load the logged-in user's saved games.
  useEffect(() => {
    if (!isLoaded || !isSignedIn) {
      return;
    }

    let active = true;

    async function loadGames() {
      try {
        const token = await getToken();

        if (!token) {
          throw new Error("Please sign in first.");
        }

        const savedGames = await gameLibraryService.getGames(token);

        if (active) {
          setGames(savedGames);
        }
      } catch (err) {
        if (active) {
          setError(getErrorMessage(err));
        }
      } finally {
        if (active) {
          setIsLoading(false);
        }
      }
    }

    void loadGames();

    return () => {
      active = false;
    };
  }, [isLoaded, isSignedIn, getToken]);

  // Add a game to the user's library.
  async function addGame(
    title: string,
    genre: string,
    status: string
  ): Promise<string> {
    setIsSaving(true);
    setError("");
    setMessage("");

    try {
      const token = await getToken();

      if (!token) {
        throw new Error("Please sign in first.");
      }

      const newGame = await gameLibraryService.addGame(
        title,
        genre,
        status,
        token
      );

      setGames((current) => [...current, newGame]);
      setMessage("Game added successfully.");

      return "Game added successfully.";
    } catch (err) {
      return getErrorMessage(err);
    } finally {
      setIsSaving(false);
    }
  }

  // Remove a game from the user's library.
  async function removeGame(id: number): Promise<void> {
    setIsSaving(true);
    setError("");
    setMessage("");

    try {
      const token = await getToken();

      if (!token) {
        throw new Error("Please sign in first.");
      }

      await gameLibraryService.removeGame(id, token);

      setGames((current) =>
        current.filter((game) => game.id !== id)
      );

      setMessage("Game removed successfully.");
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setIsSaving(false);
    }
  }

  // Change a game's installation status.
  async function updateGameStatus(
    id: number,
    status: string
  ): Promise<void> {
    setIsSaving(true);
    setError("");
    setMessage("");

    try {
      const token = await getToken();

      if (!token) {
        throw new Error("Please sign in first.");
      }

      await gameLibraryService.updateGameStatus(
        id,
        status,
        token
      );

      setGames((current) =>
        current.map((game) =>
          game.id === id ? { ...game, status } : game
        )
      );

      setMessage("Game status updated successfully.");
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setIsSaving(false);
    }
  }

  return {
    games,
    message,
    error,
    isLoading,
    isSaving,
    addGame,
    removeGame,
    updateGameStatus,
  };
}