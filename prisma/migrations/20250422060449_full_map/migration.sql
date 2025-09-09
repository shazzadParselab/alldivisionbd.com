-- CreateTable
CREATE TABLE `Mouza` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `slug` VARCHAR(191) NOT NULL,
    `union_id` INTEGER NOT NULL,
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
CREATE TABLE `CityCorporation` (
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

-- CreateTable
CREATE TABLE `Ward` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `slug` VARCHAR(191) NOT NULL,
    `city_corporation_id` INTEGER NOT NULL,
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
CREATE TABLE `Moholla` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `slug` VARCHAR(191) NOT NULL,
    `ward_id` INTEGER NOT NULL,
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
ALTER TABLE `Mouza` ADD CONSTRAINT `Mouza_union_id_fkey` FOREIGN KEY (`union_id`) REFERENCES `Union`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `CityCorporation` ADD CONSTRAINT `CityCorporation_district_id_fkey` FOREIGN KEY (`district_id`) REFERENCES `District`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `Ward` ADD CONSTRAINT `Ward_city_corporation_id_fkey` FOREIGN KEY (`city_corporation_id`) REFERENCES `CityCorporation`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `Moholla` ADD CONSTRAINT `Moholla_ward_id_fkey` FOREIGN KEY (`ward_id`) REFERENCES `Ward`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;
