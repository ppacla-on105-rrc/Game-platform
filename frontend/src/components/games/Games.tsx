import { useState, type FormEvent } from "react";
import { useGames } from "../../hooks/useGames";

function Games() {
  const { games, myGames, isSignedIn, error, addGame, removeGame } = useGames();

  const [view, setView] = useState<"all" | "mine">("all");
  const [title, setTitle] = useState("");
  const [genre, setGenre] = useState("");
  const [description, setDescription] = useState("");

  const showingMine = isSignedIn && view === "mine";
  const visibleGames = showingMine ? myGames : games;

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const gameWasAdded = await addGame(title, genre, description);
    if (!gameWasAdded) return;

    setTitle("");
    setGenre("");
    setDescription("");
  }

  return (
    <section className="games">
      <h2>{showingMine ? "My Games" : "Available Games"}</h2>

      {isSignedIn && (
        <>
          <div>
            <button
              type="button"
              aria-pressed={!showingMine}
              onClick={() => setView("all")}
            >
              All Games
            </button>
            <button
              type="button"
              aria-pressed={showingMine}
              onClick={() => setView("mine")}
            >
              My Games
            </button>
          </div>

          <form onSubmit={handleSubmit}>
            <div>
              <label htmlFor="game-title">Game title</label>
              <input
                id="game-title"
                type="text"
                value={title}
                onChange={(event) => setTitle(event.target.value)}
              />
            </div>

            <div>
              <label htmlFor="game-genre">Genre</label>
              <input
                id="game-genre"
                type="text"
                value={genre}
                onChange={(event) => setGenre(event.target.value)}
              />
            </div>

            <div>
              <label htmlFor="game-description">Description</label>
              <textarea
                id="game-description"
                value={description}
                onChange={(event) => setDescription(event.target.value)}
              />
            </div>

            <button type="submit">Add Game</button>
          </form>
        </>
      )}

      {error && <p role="alert">{error}</p>}

      <div className="games-list">
        {visibleGames.map((game) => (
          <article className="game-card" key={game.id}>
            <h3>{game.title}</h3>
            <p>Genre: {game.genre}</p>
            <p>{game.description}</p>

            {isSignedIn && myGames.some((ownedGame) => ownedGame.id === game.id) && (
              <button type="button" onClick={() => void removeGame(game.id)}>
                Remove
              </button>
            )}
          </article>
        ))}
      </div>
    </section>
  );
}

export default Games;