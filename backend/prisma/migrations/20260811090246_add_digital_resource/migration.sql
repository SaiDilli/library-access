-- CreateEnum
CREATE TYPE "ResourceType" AS ENUM ('PDF', 'EBOOK', 'DOCUMENT', 'VIDEO', 'OTHER');

-- CreateTable
CREATE TABLE "DigitalResource" (
    "id" SERIAL NOT NULL,
    "title" TEXT NOT NULL,
    "description" TEXT,
    "resourceUrl" TEXT NOT NULL,
    "type" "ResourceType" NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "DigitalResource_pkey" PRIMARY KEY ("id")
);
