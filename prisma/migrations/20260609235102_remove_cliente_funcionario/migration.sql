/*
  Warnings:

  - You are about to drop the column `clienteId` on the `Ingresso` table. All the data in the column will be lost.
  - You are about to drop the column `funcionarioId` on the `Ingresso` table. All the data in the column will be lost.
  - You are about to drop the `Cliente` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `Funcionario` table. If the table is not empty, all the data it contains will be lost.

*/
-- DropForeignKey
ALTER TABLE "Ingresso" DROP CONSTRAINT "Ingresso_clienteId_fkey";

-- DropForeignKey
ALTER TABLE "Ingresso" DROP CONSTRAINT "Ingresso_funcionarioId_fkey";

-- DropIndex
DROP INDEX "Ingresso_clienteId_idx";

-- DropIndex
DROP INDEX "Ingresso_funcionarioId_idx";

-- AlterTable
ALTER TABLE "Ingresso" DROP COLUMN "clienteId",
DROP COLUMN "funcionarioId";

-- DropTable
DROP TABLE "Cliente";

-- DropTable
DROP TABLE "Funcionario";
