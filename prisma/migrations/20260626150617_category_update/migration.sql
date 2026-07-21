/*
  Warnings:

  - The values [all_catalog,eco_home_decor,raffia_bags,raffia_earrings,adire_prints,raffia_products] on the enum `product_category` will be removed. If these variants are still used in the database, this will fail.

*/
-- AlterTable
ALTER TABLE `product` MODIFY `category` ENUM('others', 'Fashion_Deals', 'Home_Deals', 'Beauty_Deals', 'Pet_Supplies_Deals', 'Kids_Baby_Deals', 'Phone_Tablet_Deals', 'Sports_Deals', 'Automobile_Deals', 'DIY_Tools_Deals', 'Tech_Deals') NOT NULL DEFAULT 'others';
