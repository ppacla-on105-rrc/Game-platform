/*
  Warnings:

  - A unique constraint covering the columns `[userId,gameId]` on the table `LibraryEntry` will be added. If there are existing duplicate values, this will fail.

*/
-- DropIndex
DROP INDEX "LibraryEntry_gameId_key";

-- AlterTable
ALTER TABLE "LibraryEntry" ADD COLUMN     "userId" INTEGER;

-- CreateIndex
CREATE UNIQUE INDEX "LibraryEntry_userId_gameId_key" ON "LibraryEntry"("userId", "gameId");

-- AddForeignKey
ALTER TABLE "LibraryEntry" ADD CONSTRAINT "LibraryEntry_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE SET NULL ON UPDATE CASCADE;
