/*
  Warnings:

  - A unique constraint covering the columns `[registrationNumber]` on the table `User` will be added. If there are existing duplicate values, this will fail.

*/
-- AlterTable
ALTER TABLE "User" ADD COLUMN     "branch" TEXT,
ADD COLUMN     "phoneNumber" TEXT,
ADD COLUMN     "registrationNumber" TEXT,
ADD COLUMN     "section" TEXT,
ADD COLUMN     "year" TEXT;

-- CreateIndex
CREATE UNIQUE INDEX "User_registrationNumber_key" ON "User"("registrationNumber");
