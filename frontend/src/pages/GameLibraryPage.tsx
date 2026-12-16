import { useAuth, SignInButton, SignUpButton } from "@clerk/react";
import GameLibrary from "../components/game-library/GameLibrary";
import GameLibraryForm from "../components/game-library/GameLibraryForm";
import { useGameLibrary } from "../hooks/useGameLibrary";

// Display the logged-in user's personal game library.
function PersonalGameLibrary() {
  const {
    games,
    message,
    error,
    isLoading,
    isSaving,
    addGame,
    removeGame,
    updateGameStatus,
  } = useGameLibrary();

  return (
    <section>
      <h1>Game Library</h1>

      {message && <p role="status">{message}</p>}

      {error && <p role="alert">{error}</p>}

      <GameLibraryForm
        onAddGame={addGame}
        isSaving={isSaving || isLoading}
      />

      <GameLibrary
        games={games}
        isLoading={isLoading}
        isSaving={isSaving}
        onRemoveGame={removeGame}
        onUpdateStatus={updateGameStatus}
      />
    </section>
  );
}

// Display the appropriate page based on authentication.
function GameLibraryPage() {
  const { isLoaded, isSignedIn, userId } = useAuth();

  if (!isLoaded) {
    return <p>Loading...</p>;
  }

  if (!isSignedIn) {
    return (
      <section>
        <h1>Game Library</h1>

        <p>
          Please sign in or create an account to manage
          your personal game library.
        </p>

        <SignInButton />
        <SignUpButton />
      </section>
    );
  }

  return <PersonalGameLibrary key={userId} />;
}

export default GameLibraryPage;