import { useEffect, useState } from "react";
import { useAuth } from "@clerk/react";
import type { Game } from "../types/Game";
import { gamesService } from "../services/gamesService";

function errorMessage(error: unknown, fallback: string): string {
  return error instanceof Error ? error.message : fallback;
}

export function useGames() {
  const { getToken, isSignedIn, sessionId } = useAuth();
  const [games, setGames] = useState<Game[]>([]);
  const [mine, setMine] = useState<{
    sessionId: string;
    games: Game[];
  } | null>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;

    gamesService.getAllGames()
      .then((loadedGames) => {
        if (active) setGames(loadedGames);
      })
      .catch((error: unknown) => {
        if (active) setError(errorMessage(error, "Unable to load games."));
      });

    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (!isSignedIn || !sessionId) return;

    const currentSessionId = sessionId;
    let active = true;

    async function loadMyGames() {
      try {
        const token = await getToken();
        if (!token) return;

        const loadedGames = await gamesService.getMyGames(token);
        if (active) {
          setMine({ sessionId: currentSessionId, games: loadedGames });
        }
      } catch (error) {
        if (active) setError(errorMessage(error, "Unable to load My Games."));
      }
    }

    void loadMyGames();

    return () => {
      active = false;
    };
  }, [getToken, isSignedIn, sessionId]);

  async function addGame(
    title: string,
    genre: string,
    description: string,
  ): Promise<boolean> {
    setError("");

    try {
      const token = await getToken();
      if (!isSignedIn || !sessionId || !token) {
        throw new Error("Sign in to add a game.");
      }

      const game = await gamesService.createGame(title, genre, description, token);
      setGames((current) => [...current.filter((item) => item.id !== game.id), game]);

      setMine((current) => current?.sessionId === sessionId
        ? { ...current, games: [...current.games.filter((item) => item.id !== game.id), game] }
        : { sessionId, games: [game] });

      return true;
    } catch (error) {
      setError(errorMessage(error, "Unable to add the game."));
      return false;
    }
  }

  async function removeGame(id: number): Promise<void> {
    setError("");

    try {
      const token = await getToken();
      if (!isSignedIn || !token) {
        throw new Error("Sign in to remove a game.");
      }

      await gamesService.removeGame(id, token);
      setGames((current) => current.filter((game) => game.id !== id));
      setMine((current) => current && current.sessionId === sessionId
        ? { ...current, games: current.games.filter((game) => game.id !== id) }
        : current);
    } catch (error) {
      setError(errorMessage(error, "Unable to remove the game."));
    }
  }

  const myGames = isSignedIn && mine && mine.sessionId === sessionId
    ? mine.games
    : [];

  return { games, myGames, isSignedIn, error, addGame, removeGame };
}