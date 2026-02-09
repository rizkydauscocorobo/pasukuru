import { MigrationInterface, QueryRunner } from 'typeorm';

export class AlterAdminTable1767018932098 implements MigrationInterface {
  name = 'AlterAdminTable1767018932098';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`ALTER TABLE \`admins\` DROP COLUMN \`company\``);
    await queryRunner.query(`ALTER TABLE \`admins\` DROP COLUMN \`address\``);
    await queryRunner.query(
      `ALTER TABLE \`admins\` DROP COLUMN \`stripe_publishable_key\``,
    );
    await queryRunner.query(
      `ALTER TABLE \`admins\` DROP COLUMN \`agent_image_file_id\``,
    );
    await queryRunner.query(
      `ALTER TABLE \`admins\` DROP COLUMN \`terms_file_id\``,
    );
    await queryRunner.query(
      `ALTER TABLE \`admins\` DROP COLUMN \`rule_file_id\``,
    );
    await queryRunner.query(
      `ALTER TABLE \`admins\` DROP COLUMN \`manager_name\``,
    );
    await queryRunner.query(
      `ALTER TABLE \`admins\` DROP COLUMN \`is_sale_passed_to_parent\``,
    );
    await queryRunner.query(
      `ALTER TABLE \`admins\` ADD \`businessName\` varchar(255) NULL COMMENT 'Business name'`,
    );
    await queryRunner.query(
      `ALTER TABLE \`admins\` ADD \`businessAddress\` varchar(255) NULL COMMENT 'Business address'`,
    );
    await queryRunner.query(
      `ALTER TABLE \`admins\` ADD \`shop_logo_file_id\` int NULL COMMENT 'Shop logo file ID'`,
    );
    await queryRunner.query(
      `ALTER TABLE \`admins\` ADD \`contact_phone_number\` varchar(255) NULL COMMENT 'Contact phone number'`,
    );
    await queryRunner.query(
      `ALTER TABLE \`admins\` ADD \`representative_name\` varchar(255) NULL COMMENT 'Representative name'`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE \`admins\` DROP COLUMN \`representative_name\``,
    );
    await queryRunner.query(
      `ALTER TABLE \`admins\` DROP COLUMN \`contact_phone_number\``,
    );
    await queryRunner.query(
      `ALTER TABLE \`admins\` DROP COLUMN \`shop_logo_file_id\``,
    );
    await queryRunner.query(
      `ALTER TABLE \`admins\` DROP COLUMN \`businessAddress\``,
    );
    await queryRunner.query(
      `ALTER TABLE \`admins\` DROP COLUMN \`businessName\``,
    );
    await queryRunner.query(
      `ALTER TABLE \`admins\` ADD \`is_sale_passed_to_parent\` text CHARACTER SET "utf8mb4" COLLATE "utf8mb4_unicode_ci" NULL COMMENT 'Is sale passed to parent text' DEFAULT 'NULL'`,
    );
    await queryRunner.query(
      `ALTER TABLE \`admins\` ADD \`manager_name\` varchar(255) CHARACTER SET "utf8mb4" COLLATE "utf8mb4_unicode_ci" NULL COMMENT 'Manager name' DEFAULT 'NULL'`,
    );
    await queryRunner.query(
      `ALTER TABLE \`admins\` ADD \`rule_file_id\` int NULL COMMENT 'Terms file ID' DEFAULT 'NULL'`,
    );
    await queryRunner.query(
      `ALTER TABLE \`admins\` ADD \`terms_file_id\` int NULL COMMENT 'Terms file ID' DEFAULT 'NULL'`,
    );
    await queryRunner.query(
      `ALTER TABLE \`admins\` ADD \`agent_image_file_id\` int NULL COMMENT 'Agent image file ID' DEFAULT 'NULL'`,
    );
    await queryRunner.query(
      `ALTER TABLE \`admins\` ADD \`stripe_publishable_key\` varchar(255) CHARACTER SET "utf8mb4" COLLATE "utf8mb4_unicode_ci" NULL COMMENT 'Stripe public key' DEFAULT 'NULL'`,
    );
    await queryRunner.query(
      `ALTER TABLE \`admins\` ADD \`address\` varchar(255) CHARACTER SET "utf8mb4" COLLATE "utf8mb4_unicode_ci" NULL COMMENT 'Address' DEFAULT 'NULL'`,
    );
    await queryRunner.query(
      `ALTER TABLE \`admins\` ADD \`company\` varchar(255) CHARACTER SET "utf8mb4" COLLATE "utf8mb4_unicode_ci" NULL COMMENT 'Company name' DEFAULT 'NULL'`,
    );
  }
}
