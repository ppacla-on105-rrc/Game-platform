import type { Request, Response } from "express";
import { getAuth } from "@clerk/express";
import { libraryService } from "../services/libraryService.js";
import type { LibraryGameInput } from "../validation/libraryValidation.js";

// GET - Retrieve the logged-in user's library games.
export async function getLibrary(
  req: Request,
  res: Response
) {
  try {
    const { userId } = getAuth(req);

    if (!userId) {
      res.status(401).json({
        message: "Sign in required",
      });
      return;
    }

    const games = await libraryService.getGames(userId);

    res.status(200).json(games);
  } catch (error) {
    console.error(error);
    res.status(500).json({
      message: "Failed to retrieve games",
    });
  }
}

// POST - Add a game to the user's library.
export async function addLibraryGame(
  req: Request,
  res: Response
) {
  try {
    const { userId } = getAuth(req);

    if (!userId) {
      res.status(401).json({
        message: "Sign in required",
      });
      return;
    }

    const data = req.body as LibraryGameInput;

    const game = await libraryService.addGame(data, userId);

    if (!game) {
      res.status(409).json({
        message: "Game already exists in your library",
      });
      return;
    }

    res.status(201).json(game);
  } catch (error) {
    console.error(error);
    res.status(500).json({
      message: "Failed to add game",
    });
  }
}

// PATCH - Update the user's game status.
export async function updateLibraryGame(
  req: Request,
  res: Response
) {
  try {
    const { userId } = getAuth(req);

    if (!userId) {
      res.status(401).json({
        message: "Sign in required",
      });
      return;
    }

    const id = Number(req.params.id);
    const { status } = req.body;

    const game = await libraryService.updateGameStatus(
      id,
      status,
      userId
    );

    if (!game) {
      res.status(404).json({
        message: "Game not found in your library",
      });
      return;
    }

    res.status(200).json(game);
  } catch (error) {
    console.error(error);
    res.status(500).json({
      message: "Failed to update game",
    });
  }
}

// DELETE - Remove a game from the user's library.
export async function deleteLibraryGame(
  req: Request,
  res: Response
) {
  try {
    const { userId } = getAuth(req);

    if (!userId) {
      res.status(401).json({
        message: "Sign in required",
      });
      return;
    }

    const id = Number(req.params.id);

    const removed = await libraryService.removeGame(
      id,
      userId
    );

    if (!removed) {
      res.status(404).json({
        message: "Game not found in your library",
      });
      return;
    }

    res.status(204).send();
  } catch (error) {
    console.error(error);
    res.status(500).json({
      message: "Failed to remove game",
    });
  }
}