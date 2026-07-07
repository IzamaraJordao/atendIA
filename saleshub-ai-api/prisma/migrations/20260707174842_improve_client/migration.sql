-- CreateEnum
CREATE TYPE "public"."ClientStatus" AS ENUM ('LEAD', 'CONTACTED', 'PROPOSAL', 'NEGOTIATION', 'CUSTOMER', 'LOST');

-- DropIndex
DROP INDEX "public"."Client_id_companyId_key";

-- AlterTable
ALTER TABLE "public"."Client" ADD COLUMN     "companyName" TEXT,
ADD COLUMN     "document" TEXT,
ADD COLUMN     "notes" TEXT,
ADD COLUMN     "source" TEXT,
ADD COLUMN     "status" "public"."ClientStatus" NOT NULL DEFAULT 'LEAD';

-- CreateIndex
CREATE INDEX "Client_companyId_idx" ON "public"."Client"("companyId");

-- CreateIndex
CREATE INDEX "Client_status_idx" ON "public"."Client"("status");

-- CreateIndex
CREATE INDEX "Client_name_idx" ON "public"."Client"("name");
