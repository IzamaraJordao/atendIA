/*
  Warnings:

  - The `source` column on the `Client` table would be dropped and recreated. This will lead to data loss if there is data in the column.

*/
-- CreateEnum
CREATE TYPE "public"."ClientSource" AS ENUM ('WEBSITE', 'WHATSAPP', 'INSTAGRAM', 'FACEBOOK', 'GOOGLE', 'INDICATION', 'MANUAL');

-- AlterTable
ALTER TABLE "public"."Client" DROP COLUMN "source",
ADD COLUMN     "source" "public"."ClientSource";
