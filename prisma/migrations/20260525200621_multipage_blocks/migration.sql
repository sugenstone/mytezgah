/*
  Warnings:

  - You are about to drop the column `order` on the `PageBlock` table. All the data in the column will be lost.
  - You are about to drop the column `page` on the `PageBlock` table. All the data in the column will be lost.

*/
-- CreateTable
CREATE TABLE "PageBlockOnPage" (
    "blockId" TEXT NOT NULL,
    "page" TEXT NOT NULL,
    "order" INTEGER NOT NULL,

    PRIMARY KEY ("blockId", "page"),
    CONSTRAINT "PageBlockOnPage_blockId_fkey" FOREIGN KEY ("blockId") REFERENCES "PageBlock" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);

-- RedefineTables
PRAGMA defer_foreign_keys=ON;
PRAGMA foreign_keys=OFF;
CREATE TABLE "new_PageBlock" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "type" TEXT NOT NULL,
    "data" TEXT NOT NULL,
    "visible" BOOLEAN NOT NULL DEFAULT true,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL
);
INSERT INTO "new_PageBlock" ("createdAt", "data", "id", "type", "updatedAt", "visible") SELECT "createdAt", "data", "id", "type", "updatedAt", "visible" FROM "PageBlock";
DROP TABLE "PageBlock";
ALTER TABLE "new_PageBlock" RENAME TO "PageBlock";
PRAGMA foreign_keys=ON;
PRAGMA defer_foreign_keys=OFF;

-- CreateIndex
CREATE INDEX "PageBlockOnPage_page_order_idx" ON "PageBlockOnPage"("page", "order");
