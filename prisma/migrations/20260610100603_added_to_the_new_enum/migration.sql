/*
  Warnings:

  - The values [Raffia_earrings] on the enum `product_category` will be removed. If these variants are still used in the database, this will fail.

*/
-- AlterTable
ALTER TABLE `product` MODIFY `category` ENUM('others', 'all_catalog', 'eco_home_decor', 'raffia_bags', 'raffia_earrings', 'adire_prints', 'raffia_products') NOT NULL DEFAULT 'others';
