/*
  Warnings:

  - A unique constraint covering the columns `[id,companyId]` on the table `Client` will be added. If there are existing duplicate values, this will fail.

*/
-- CreateIndex
CREATE UNIQUE INDEX "Client_id_companyId_key" ON "public"."Client"("id", "companyId");
