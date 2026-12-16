import { prisma } from "../lib/prisma.js";
import type { GameInput } from "../schemas/gameSchema.js";

export function getAllGames() {
  return prisma.game.findMany({ orderBy: { id: "asc" } });
}

export function getGameById(id: number) {
  return prisma.game.findUnique({ where: { id } });
}

export function getGamesByOwner(clerkId: string) {
  return prisma.game.findMany({
    where: { user: { is: { clerkId } } },
    orderBy: { id: "asc" },
  });
}

export async function createGame(data: GameInput, clerkId: string) {
  const owner = await prisma.user.upsert({
    where: { clerkId },
    update: {},
    create: { clerkId },
  });

  const { title, genre, description } = data;

  return prisma.game.create({
    data: { title, genre, description, userId: owner.id },
  });
}

export function updateGame(id: number, data: GameInput, clerkId: string) {
  const { title, genre, description } = data;

  return prisma.game.update({
    where: { id, user: { is: { clerkId } } },
    data: { title, genre, description },
  });
}

export function deleteGame(id: number, clerkId: string) {
  return prisma.game.delete({
    where: { id, user: { is: { clerkId } } },
  });
}