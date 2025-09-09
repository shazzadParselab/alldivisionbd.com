-- CreateTable
CREATE TABLE `Union` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `slug` VARCHAR(191) NOT NULL,
    `sub_district_id` INTEGER NOT NULL,
    `name_en` VARCHAR(191) NULL,
    `name_bn` VARCHAR(191) NULL,
    `title_en` VARCHAR(191) NULL,
    `title_bn` VARCHAR(191) NULL,
    `subtitle_en` VARCHAR(191) NULL,
    `subtitle_bn` VARCHAR(191) NULL,
    `description_en` VARCHAR(191) NULL,
    `description_bn` VARCHAR(191) NULL,

    UNIQUE INDEX `Union_slug_key`(`slug`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `Village` (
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

    UNIQUE INDEX `Village_slug_key`(`slug`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- AddForeignKey
ALTER TABLE `Union` ADD CONSTRAINT `Union_sub_district_id_fkey` FOREIGN KEY (`sub_district_id`) REFERENCES `SubDistrict`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `Village` ADD CONSTRAINT `Village_union_id_fkey` FOREIGN KEY (`union_id`) REFERENCES `Union`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;
