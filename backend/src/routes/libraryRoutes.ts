import { Router } from "express";
import { requireAuth } from "@clerk/express";

import {
  getLibrary,
  addLibraryGame,
  updateLibraryGame,
  deleteLibraryGame,
} from "../controllers/libraryController.js";

import {
  validateLibraryGame,
  validateLibraryStatus,
} from "../validation/libraryValidation.js";

import {
  validateRequest,
  validateId,
} from "../validate/validateRequest.js";

const router = Router();

// Retrieve the logged-in user's library games.
router.get("/", requireAuth(), getLibrary);

// Add a game to the user's library.
router.post(
  "/",
  requireAuth(),
  validateRequest(validateLibraryGame),
  addLibraryGame
);

// Update the user's game installation status.
router.patch(
  "/:id",
  requireAuth(),
  validateId,
  validateRequest(validateLibraryStatus),
  updateLibraryGame
);

// Remove a game from the user's library.
router.delete(
  "/:id",
  requireAuth(),
  validateId,
  deleteLibraryGame
);

export default router;