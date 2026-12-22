-- CreateEnum
CREATE TYPE "ChargeStatus" AS ENUM ('PENDIENTE', 'APROBADO', 'RECHAZADO', 'ANULADO', 'ERROR');

-- AlterTable
ALTER TABLE "students" ADD COLUMN     "pais" TEXT;

-- CreateTable
CREATE TABLE "charges" (
    "id" TEXT NOT NULL,
    "referencia" TEXT NOT NULL,
    "centavos" INTEGER NOT NULL,
    "moneda" TEXT NOT NULL DEFAULT 'COP',
    "concepto" TEXT NOT NULL,
    "estado" "ChargeStatus" NOT NULL DEFAULT 'PENDIENTE',
    "tipo" "PaymentType" NOT NULL DEFAULT 'MENSUALIDAD',
    "periodoCubierto" TEXT,
    "courseId" TEXT,
    "moduleId" TEXT,
    "classId" TEXT,
    "studentId" TEXT,
    "leadId" TEXT,
    "pagadorNombre" TEXT,
    "pagadorEmail" TEXT,
    "pagadorTelefono" TEXT,
    "wompiTransaccionId" TEXT,
    "wompiEstado" TEXT,
    "metodoPago" TEXT,
    "paymentId" TEXT,
    "comprobanteEnviadoEn" TIMESTAMP(3),
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "charges_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "charges_referencia_key" ON "charges"("referencia");

-- CreateIndex
CREATE UNIQUE INDEX "charges_wompiTransaccionId_key" ON "charges"("wompiTransaccionId");

-- CreateIndex
CREATE UNIQUE INDEX "charges_paymentId_key" ON "charges"("paymentId");

-- CreateIndex
CREATE INDEX "charges_estado_idx" ON "charges"("estado");

-- CreateIndex
CREATE INDEX "charges_createdAt_idx" ON "charges"("createdAt");

-- AddForeignKey
ALTER TABLE "charges" ADD CONSTRAINT "charges_courseId_fkey" FOREIGN KEY ("courseId") REFERENCES "courses"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "charges" ADD CONSTRAINT "charges_moduleId_fkey" FOREIGN KEY ("moduleId") REFERENCES "modules"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "charges" ADD CONSTRAINT "charges_classId_fkey" FOREIGN KEY ("classId") REFERENCES "classes"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "charges" ADD CONSTRAINT "charges_studentId_fkey" FOREIGN KEY ("studentId") REFERENCES "students"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "charges" ADD CONSTRAINT "charges_leadId_fkey" FOREIGN KEY ("leadId") REFERENCES "leads"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "charges" ADD CONSTRAINT "charges_paymentId_fkey" FOREIGN KEY ("paymentId") REFERENCES "payments"("id") ON DELETE SET NULL ON UPDATE CASCADE;
