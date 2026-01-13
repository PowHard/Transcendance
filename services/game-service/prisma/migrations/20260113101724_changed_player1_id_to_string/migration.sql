/*
  Warnings:

  - The primary key for the `UserStats` table will be changed. If it partially fails, the table could be left without primary key constraint.

*/
-- AlterTable
ALTER TABLE "GameMatch" ALTER COLUMN "player1Id" SET DATA TYPE TEXT;

-- AlterTable
ALTER TABLE "UserStats" DROP CONSTRAINT "UserStats_pkey",
ALTER COLUMN "userId" SET DATA TYPE TEXT,
ADD CONSTRAINT "UserStats_pkey" PRIMARY KEY ("userId");
