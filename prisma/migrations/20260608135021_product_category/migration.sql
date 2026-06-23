/*
  Warnings:

  - You are about to drop the column `category` on the `user` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE `product` ADD COLUMN `category` ENUM('others', 'all_catalog', 'eco_home_decor', 'raffia_bags', 'Raffia_earrings') NOT NULL DEFAULT 'others';

-- AlterTable
ALTER TABLE `user` DROP COLUMN `category`;
