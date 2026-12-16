import type { Game } from "../types/Game";

type GameInput = Pick<Game, "title" | "genre" | "description">;

const apiOrigin = import.meta.env.DEV ? "http://localhost:3000" : "";
const gamesUrl = `${apiOrigin}/api/games`;

async function request(
  path = "",
  options?: RequestInit,
  token?: string,
): Promise<Response> {
  const headers = new Headers(options?.headers);

  if (token) {
    headers.set("Authorization", `Bearer ${token}`);
  }

  const response = await fetch(`${gamesUrl}${path}`, { ...options, headers });

  if (!response.ok) {
    const body = await response.json().catch(() => null);
    throw new Error(body?.message || `Games request failed (${response.status}).`);
  }

  return response;
}

export const gamesRepository = {
  async getAll(): Promise<Game[]> {
    const response = await request();
    return response.json();
  },

  async getMine(token: string): Promise<Game[]> {
    const response = await request("/mine", undefined, token);
    return response.json();
  },

  async getById(id: number): Promise<Game> {
    const response = await request(`/${id}`);
    return response.json();
  },

  async create(game: GameInput, token: string): Promise<Game> {
    const response = await request("", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(game),
    }, token);
    return response.json();
  },

  async update(id: number, game: GameInput, token: string): Promise<Game> {
    const response = await request(`/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(game),
    }, token);
    return response.json();
  },

  async delete(id: number, token: string): Promise<void> {
    await request(`/${id}`, { method: "DELETE" }, token);
  },
};