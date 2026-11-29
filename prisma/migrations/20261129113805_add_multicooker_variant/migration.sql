-- CreateTable
CREATE TABLE "MulticookerVariant" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "recipeId" TEXT NOT NULL,
    "minutes" INTEGER NOT NULL,
    "programs" TEXT NOT NULL,
    "steps" TEXT NOT NULL,
    "tip" TEXT NOT NULL,
    CONSTRAINT "MulticookerVariant_recipeId_fkey" FOREIGN KEY ("recipeId") REFERENCES "Recipe" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "MulticookerVariantTranslation" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "variantId" TEXT NOT NULL,
    "locale" TEXT NOT NULL,
    "steps" TEXT NOT NULL,
    "tip" TEXT NOT NULL,
    CONSTRAINT "MulticookerVariantTranslation_variantId_fkey" FOREIGN KEY ("variantId") REFERENCES "MulticookerVariant" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);

-- CreateIndex
CREATE UNIQUE INDEX "MulticookerVariant_recipeId_key" ON "MulticookerVariant"("recipeId");

-- CreateIndex
CREATE UNIQUE INDEX "MulticookerVariantTranslation_variantId_locale_key" ON "MulticookerVariantTranslation"("variantId", "locale");
