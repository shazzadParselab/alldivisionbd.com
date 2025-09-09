-- CreateTable
CREATE TABLE `Division` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `slug` VARCHAR(191) NOT NULL,
    `name_en` VARCHAR(191) NOT NULL,
    `name_bn` VARCHAR(191) NOT NULL,
    `title_en` VARCHAR(191) NULL,
    `title_bn` VARCHAR(191) NULL,
    `subtitle_en` VARCHAR(191) NULL,
    `subtitle_bn` VARCHAR(191) NULL,
    `description_en` VARCHAR(191) NULL,
    `description_bn` VARCHAR(191) NULL,

    UNIQUE INDEX `Division_slug_key`(`slug`),
    UNIQUE INDEX `Division_name_en_key`(`name_en`),
    UNIQUE INDEX `Division_name_bn_key`(`name_bn`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `District` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `slug` VARCHAR(191) NOT NULL,
    `division_id` INTEGER NOT NULL,
    `name_en` VARCHAR(191) NULL,
    `name_bn` VARCHAR(191) NULL,
    `title_en` VARCHAR(191) NULL,
    `title_bn` VARCHAR(191) NULL,
    `subtitle_en` VARCHAR(191) NULL,
    `subtitle_bn` VARCHAR(191) NULL,
    `description_en` VARCHAR(191) NULL,
    `description_bn` VARCHAR(191) NULL,

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `SubDistrict` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `slug` VARCHAR(191) NOT NULL,
    `district_id` INTEGER NOT NULL,
    `name_en` VARCHAR(191) NULL,
    `name_bn` VARCHAR(191) NULL,
    `title_en` VARCHAR(191) NULL,
    `title_bn` VARCHAR(191) NULL,
    `subtitle_en` VARCHAR(191) NULL,
    `subtitle_bn` VARCHAR(191) NULL,
    `description_en` VARCHAR(191) NULL,
    `description_bn` VARCHAR(191) NULL,

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- AddForeignKey
ALTER TABLE `District` ADD CONSTRAINT `District_division_id_fkey` FOREIGN KEY (`division_id`) REFERENCES `Division`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `SubDistrict` ADD CONSTRAINT `SubDistrict_district_id_fkey` FOREIGN KEY (`district_id`) REFERENCES `District`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;
