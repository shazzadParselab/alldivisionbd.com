/*
  Warnings:

  - A unique constraint covering the columns `[slug]` on the table `District` will be added. If there are existing duplicate values, this will fail.
  - A unique constraint covering the columns `[slug]` on the table `SubDistrict` will be added. If there are existing duplicate values, this will fail.

*/
-- CreateIndex
CREATE UNIQUE INDEX `District_slug_key` ON `District`(`slug`);

-- CreateIndex
CREATE UNIQUE INDEX `SubDistrict_slug_key` ON `SubDistrict`(`slug`);
