-- CreateTable
CREATE TABLE "SurfacePreset" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "name" TEXT NOT NULL,
    "description" TEXT,
    "roughness" REAL NOT NULL DEFAULT 0.5,
    "metalness" REAL NOT NULL DEFAULT 0.0,
    "clearcoat" REAL NOT NULL DEFAULT 0.0,
    "clearcoatRoughness" REAL NOT NULL DEFAULT 0.1,
    "reflectivity" REAL NOT NULL DEFAULT 0.5,
    "envMapIntensity" REAL NOT NULL DEFAULT 1.0,
    "normalScale" REAL NOT NULL DEFAULT 0.5,
    "displacementScale" REAL NOT NULL DEFAULT 0.0,
    "textureRepeat" REAL NOT NULL DEFAULT 1.0,
    "baseColor" TEXT NOT NULL DEFAULT '#ffffff',
    "environment" TEXT NOT NULL DEFAULT 'studio',
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL
);

-- RedefineTables
PRAGMA defer_foreign_keys=ON;
PRAGMA foreign_keys=OFF;
CREATE TABLE "new_Product" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "name" TEXT NOT NULL,
    "slug" TEXT NOT NULL,
    "description" TEXT,
    "content" TEXT,
    "price" REAL,
    "categoryId" TEXT NOT NULL,
    "isFeatured" BOOLEAN NOT NULL DEFAULT false,
    "isNew" BOOLEAN NOT NULL DEFAULT false,
    "features" TEXT,
    "technicalDetails" TEXT,
    "metaTitle" TEXT,
    "metaDescription" TEXT,
    "mainImage" TEXT,
    "surfacePresetId" TEXT,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL,
    CONSTRAINT "Product_categoryId_fkey" FOREIGN KEY ("categoryId") REFERENCES "Category" ("id") ON DELETE RESTRICT ON UPDATE CASCADE,
    CONSTRAINT "Product_surfacePresetId_fkey" FOREIGN KEY ("surfacePresetId") REFERENCES "SurfacePreset" ("id") ON DELETE SET NULL ON UPDATE CASCADE
);
INSERT INTO "new_Product" ("categoryId", "content", "createdAt", "description", "features", "id", "isFeatured", "isNew", "metaDescription", "metaTitle", "name", "price", "slug", "technicalDetails", "updatedAt") SELECT "categoryId", "content", "createdAt", "description", "features", "id", "isFeatured", "isNew", "metaDescription", "metaTitle", "name", "price", "slug", "technicalDetails", "updatedAt" FROM "Product";
DROP TABLE "Product";
ALTER TABLE "new_Product" RENAME TO "Product";
CREATE UNIQUE INDEX "Product_slug_key" ON "Product"("slug");
PRAGMA foreign_keys=ON;
PRAGMA defer_foreign_keys=OFF;
