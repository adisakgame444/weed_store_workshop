-- CreateTable
CREATE TABLE "ProductWeight" (
    "id" TEXT NOT NULL,
    "weight" DOUBLE PRECISION NOT NULL,
    "price" DOUBLE PRECISION NOT NULL,
    "productId" TEXT NOT NULL,

    CONSTRAINT "ProductWeight_pkey" PRIMARY KEY ("id")
);

-- AddForeignKey
ALTER TABLE "ProductWeight" ADD CONSTRAINT "ProductWeight_productId_fkey" FOREIGN KEY ("productId") REFERENCES "Product"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
