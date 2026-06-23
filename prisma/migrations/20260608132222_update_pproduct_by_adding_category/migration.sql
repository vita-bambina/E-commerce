-- AlterTable
ALTER TABLE `user` ADD COLUMN `category` ENUM('others', 'all_catalog', 'eco_home_decor', 'raffia_bags', 'Raffia_earrings') NOT NULL DEFAULT 'others';
