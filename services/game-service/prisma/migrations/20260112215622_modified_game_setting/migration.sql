/*
  Warnings:

  - Changed the type of `player1Id` on the `GameMatch` table. No cast exists, the column would be dropped and recreated, which cannot be done if there is data, since the column is required.

*/
-- AlterTable
ALTER TABLE "GameMatch" DROP COLUMN "player1Id",
ADD COLUMN     "player1Id" INTEGER NOT NULL;
