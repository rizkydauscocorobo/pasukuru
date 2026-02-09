import { MigrationInterface, QueryRunner } from 'typeorm';

export class AlterTablePages1759736669589 implements MigrationInterface {
  name = 'AlterTablePages1759736669589';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `CREATE TABLE \`page_templates\` (\`id\` int NOT NULL AUTO_INCREMENT COMMENT 'ID', \`admin_id\` int NOT NULL COMMENT 'Admin ID', \`page_id\` int NOT NULL COMMENT 'Page ID', \`use_page_template_revision_id\` int NOT NULL COMMENT '使用中のテンプレート履歴ID', \`use_private_page_template_revision_id\` int NULL COMMENT '限定テンプレート履歴ID', \`is_enabled\` tinyint(1) NOT NULL COMMENT '有効フラグ/論理削除は別' DEFAULT 1, \`created_at\` datetime(6) NULL DEFAULT CURRENT_TIMESTAMP(6), \`updated_at\` datetime(6) NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6), \`deleted_at\` datetime(6) NULL, PRIMARY KEY (\`id\`)) ENGINE=InnoDB`,
    );
    await queryRunner.query(
      `CREATE TABLE \`page_template_revisions\` (\`id\` int NOT NULL AUTO_INCREMENT COMMENT 'ID', \`admin_id\` int NOT NULL COMMENT 'Admin ID', \`page_template_id\` int NOT NULL COMMENT 'Page template ID', \`line_url\` varchar(255) NULL COMMENT 'LINE URL', \`twitter_url\` varchar(255) NULL COMMENT 'Twitter URL', \`facebook_url\` varchar(255) NULL COMMENT 'Facebook URL', \`youtube_url\` varchar(255) NULL COMMENT 'YouTube URL', \`instagram_url\` varchar(255) NULL COMMENT 'Instagram URL', \`pinterest_url\` varchar(255) NULL COMMENT 'Pinterest URL', \`hp_url\` varchar(255) NULL COMMENT 'Homepage URL', \`tiktok_url\` varchar(255) NULL COMMENT 'TikTok URL', \`other_url\` varchar(255) NULL COMMENT 'Other URL', \`tel\` varchar(255) NULL COMMENT 'Telephone number', \`mail_address\` varchar(255) NULL COMMENT 'Email address', \`title\` varchar(255) NULL COMMENT 'Page title', \`main_html\` mediumtext NULL COMMENT 'Main HTML', \`input_message\` text NULL COMMENT 'Sub title', \`input_message_title\` varchar(255) NULL COMMENT 'HTML title', \`footer\` text NULL COMMENT 'Footer area', \`privacy_policy_url\` varchar(255) NULL COMMENT 'Privacy policy URL', \`script\` mediumtext NULL COMMENT 'Embedded JavaScript', \`css\` mediumtext NULL COMMENT 'Custom CSS', \`gtag\` varchar(255) NULL COMMENT 'Google Tag Manager code', \`gconsole\` varchar(255) NULL COMMENT 'Google Search Console verification code', \`description\` varchar(255) NULL COMMENT 'Meta description', \`keywords\` text NULL COMMENT 'Meta keywords', \`business_hours\` varchar(255) NULL COMMENT 'Business hours', \`header_logo_file_id\` int NULL COMMENT 'Header logo file ID', \`header_button_title\` varchar(255) NULL COMMENT 'Header button text', \`header_button_url\` varchar(255) NULL COMMENT 'Header button URL', \`header_button_font_color\` varchar(255) NOT NULL COMMENT 'Header button text color', \`header_button_background_color\` varchar(255) NOT NULL COMMENT 'Header button background color', \`stripe_secret_key\` varchar(255) NULL COMMENT 'Stripe secret key', \`stripe_public_key\` varchar(255) NULL COMMENT 'Stripe public key', \`name\` varchar(255) NULL COMMENT 'Template alias name', \`company_display_type_id\` int NOT NULL COMMENT 'Company name display type ID', \`introducer_name_display_type_id\` int NOT NULL COMMENT 'Introducer name display type ID', \`date_of_birth_display_type_id\` int NOT NULL COMMENT 'Date of birth display type ID', \`tel_display_type_id\` int NOT NULL COMMENT 'Telephone number display type ID', \`address_display_type_id\` int NOT NULL COMMENT 'Address display type ID', \`hope_contact_date_display_type_id\` int NOT NULL COMMENT 'Preferred contact date/time display type ID', \`content_display_type_id\` int NOT NULL COMMENT 'Inquiry content display type ID', \`is_enabled\` tinyint(1) NOT NULL COMMENT 'Enabled flag / logical deletion is separate' DEFAULT 1, \`created_at\` datetime(6) NULL DEFAULT CURRENT_TIMESTAMP(6), \`updated_at\` datetime(6) NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6), \`deleted_at\` datetime(6) NULL COMMENT 'Logical deletion timestamp', PRIMARY KEY (\`id\`)) ENGINE=InnoDB`,
    );
    await queryRunner.query(
      `CREATE TABLE \`page_template_revision_questions\` (\`id\` int NOT NULL AUTO_INCREMENT COMMENT 'ID', \`admin_id\` int NOT NULL COMMENT 'Admin ID', \`page_template_revision_id\` int NOT NULL COMMENT 'Page template revision ID', \`question\` varchar(255) NOT NULL COMMENT 'Question', \`answer_title\` varchar(255) NOT NULL COMMENT 'Answer title', \`answer\` text NOT NULL COMMENT 'Answer content', \`is_enabled\` tinyint(1) NOT NULL COMMENT 'Enabled flag / logical deletion is separate' DEFAULT 1, \`created_at\` datetime(6) NULL DEFAULT CURRENT_TIMESTAMP(6), \`updated_at\` datetime(6) NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6), \`deleted_at\` datetime(6) NULL COMMENT 'Logical deletion timestamp', PRIMARY KEY (\`id\`)) ENGINE=InnoDB`,
    );
    await queryRunner.query(
      `CREATE TABLE \`page_template_revision_limited_unlock_items\` (\`id\` int NOT NULL AUTO_INCREMENT COMMENT 'ID', \`admin_id\` int NOT NULL COMMENT 'Admin ID', \`page_template_revision_id\` int NOT NULL COMMENT 'Page template revision ID', \`item_id\` int NOT NULL COMMENT 'Item ID', \`is_enabled\` tinyint(1) NOT NULL COMMENT 'Enabled flag / logical deletion is separate' DEFAULT 1, \`created_at\` datetime(6) NULL DEFAULT CURRENT_TIMESTAMP(6), \`updated_at\` datetime(6) NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6), \`deleted_at\` datetime(6) NULL COMMENT 'Logical deletion timestamp', PRIMARY KEY (\`id\`)) ENGINE=InnoDB`,
    );
    await queryRunner.query(
      `CREATE TABLE \`page_template_revision_items\` (\`id\` int NOT NULL AUTO_INCREMENT COMMENT 'ID', \`admin_id\` int NOT NULL COMMENT 'Admin ID', \`page_template_revision_id\` int NOT NULL COMMENT 'Page template revision ID', \`item_id\` int NOT NULL COMMENT 'Item ID', \`is_enabled\` tinyint(1) NOT NULL COMMENT 'Enabled flag / logical deletion is separate' DEFAULT 1, \`created_at\` datetime(6) NULL DEFAULT CURRENT_TIMESTAMP(6), \`updated_at\` datetime(6) NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6), \`deleted_at\` datetime(6) NULL COMMENT 'Logical deletion timestamp', PRIMARY KEY (\`id\`)) ENGINE=InnoDB`,
    );
    await queryRunner.query(
      `CREATE TABLE \`page_template_revision_headers\` (\`id\` int NOT NULL AUTO_INCREMENT COMMENT 'ID', \`admin_id\` int NOT NULL COMMENT 'Admin ID', \`page_template_revision_id\` int NOT NULL COMMENT 'Page template revision ID', \`title\` varchar(255) NULL COMMENT 'Title', \`url\` varchar(255) NULL COMMENT 'Link URL', \`sort_no\` int NOT NULL COMMENT 'Sort order', \`is_target_blank\` tinyint(1) NOT NULL COMMENT 'Open in a new tab' DEFAULT 0, \`is_enabled\` tinyint(1) NOT NULL COMMENT 'Enabled flag / logical deletion is separate' DEFAULT 1, \`created_at\` datetime(6) NULL DEFAULT CURRENT_TIMESTAMP(6), \`updated_at\` datetime(6) NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6), \`deleted_at\` datetime(6) NULL COMMENT 'Logical deletion timestamp', PRIMARY KEY (\`id\`)) ENGINE=InnoDB`,
    );
    await queryRunner.query(
      `CREATE TABLE \`page_item_variation_accesses\` (\`id\` int NOT NULL AUTO_INCREMENT COMMENT 'ID', \`admin_id\` int NOT NULL COMMENT 'Admin ID', \`page_id\` int NOT NULL COMMENT 'Page ID', \`item_variation_id\` int NOT NULL COMMENT 'Item variation ID', \`access_date\` date NOT NULL COMMENT 'Access date', \`access_count\` int NOT NULL COMMENT 'Access count', \`is_enabled\` tinyint(1) NOT NULL COMMENT 'Enabled flag / logical deletion is separate' DEFAULT 1, \`created_at\` datetime(6) NULL DEFAULT CURRENT_TIMESTAMP(6), \`updated_at\` datetime(6) NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6), \`deleted_at\` datetime(6) NULL COMMENT 'Logical deletion timestamp', PRIMARY KEY (\`id\`)) ENGINE=InnoDB`,
    );
    await queryRunner.query(
      `CREATE TABLE \`page_accesses\` (\`id\` int NOT NULL AUTO_INCREMENT COMMENT 'ID', \`admin_id\` int NOT NULL COMMENT 'Admin ID', \`page_id\` int NOT NULL COMMENT 'Page ID', \`access_date\` date NOT NULL COMMENT 'Access date', \`access_count\` int NOT NULL COMMENT 'Access count', \`is_enabled\` tinyint(1) NOT NULL COMMENT 'Enabled flag / logical deletion is separate' DEFAULT 1, \`created_at\` datetime(6) NULL DEFAULT CURRENT_TIMESTAMP(6), \`updated_at\` datetime(6) NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6), \`deleted_at\` datetime(6) NULL COMMENT 'Logical deletion timestamp', PRIMARY KEY (\`id\`)) ENGINE=InnoDB`,
    );
    await queryRunner.query(`ALTER TABLE \`pages\` DROP COLUMN \`content\``);
    await queryRunner.query(
      `ALTER TABLE \`pages\` DROP COLUMN \`metaDescription\``,
    );
    await queryRunner.query(
      `ALTER TABLE \`pages\` DROP COLUMN \`is_published\``,
    );
    await queryRunner.query(`ALTER TABLE \`pages\` DROP COLUMN \`is_enabled\``);
    await queryRunner.query(
      `ALTER TABLE \`pages\` ADD \`use_page_template_id\` int NOT NULL COMMENT 'Use page template ID'`,
    );
    await queryRunner.query(
      `ALTER TABLE \`pages\` ADD \`is_public\` tinyint NOT NULL COMMENT 'Published status' DEFAULT 0`,
    );
    await queryRunner.query(
      `ALTER TABLE \`pages\` ADD \`sort_no\` int NOT NULL COMMENT 'Sort number' DEFAULT '0'`,
    );
    await queryRunner.query(
      `ALTER TABLE \`agents\` CHANGE \`is_bonus_setting_enabled\` \`is_bonus_setting_enabled\` tinyint(1) NOT NULL COMMENT 'Bonus setting enabled flag'`,
    );
    await queryRunner.query(
      `ALTER TABLE \`agents\` CHANGE \`is_enabled\` \`is_enabled\` tinyint(1) NOT NULL COMMENT 'Enabled flag / logical deletion is separate' DEFAULT 1`,
    );
    await queryRunner.query(
      `ALTER TABLE \`item_variations\` DROP COLUMN \`member_period_type_id\``,
    );
    await queryRunner.query(
      `ALTER TABLE \`item_variations\` ADD \`member_period_type_id\` int NULL COMMENT 'Membership Period Type ID'`,
    );
    await queryRunner.query(
      `ALTER TABLE \`item_labels\` CHANGE \`created_at\` \`created_at\` datetime(6) NOT NULL COMMENT 'Created at' DEFAULT CURRENT_TIMESTAMP(6)`,
    );
    await queryRunner.query(
      `ALTER TABLE \`items\` DROP COLUMN \`member_period_type_id\``,
    );
    await queryRunner.query(
      `ALTER TABLE \`items\` ADD \`member_period_type_id\` int NULL COMMENT 'Membership Period Type ID'`,
    );
    await queryRunner.query(
      `ALTER TABLE \`items\` DROP COLUMN \`profit_level_count\``,
    );
    await queryRunner.query(
      `ALTER TABLE \`items\` ADD \`profit_level_count\` int NULL COMMENT 'Profit Level Count (null=> No reward, 0=> Retailer, 1=> Higher-level store (1st tier), 2=> Higher-level store (2nd tier))'`,
    );
    await queryRunner.query(
      `ALTER TABLE \`items\` DROP COLUMN \`shipping_method_id\``,
    );
    await queryRunner.query(
      `ALTER TABLE \`items\` ADD \`shipping_method_id\` int NULL COMMENT 'Shipping Method ID'`,
    );
    await queryRunner.query(
      `ALTER TABLE \`user_mails\` CHANGE \`is_can_send\` \`is_can_send\` tinyint(1) NOT NULL COMMENT 'Can send flag' DEFAULT 0`,
    );
    await queryRunner.query(
      `ALTER TABLE \`user_mails\` CHANGE \`is_completed\` \`is_completed\` tinyint(1) NOT NULL COMMENT 'Completed send flag' DEFAULT 0`,
    );
    await queryRunner.query(
      `ALTER TABLE \`user_mails\` CHANGE \`is_enabled\` \`is_enabled\` tinyint(1) NOT NULL COMMENT 'Enabled flag / logical deletion is separate' DEFAULT 1`,
    );
    await queryRunner.query(
      `ALTER TABLE \`page_templates\` ADD CONSTRAINT \`FK_43c948012c4ef4154199e7b210c\` FOREIGN KEY (\`admin_id\`) REFERENCES \`admins\`(\`id\`) ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE \`page_templates\` ADD CONSTRAINT \`FK_20c059cb1b354b1b5b351c11c9c\` FOREIGN KEY (\`page_id\`) REFERENCES \`pages\`(\`id\`) ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE \`page_template_revisions\` ADD CONSTRAINT \`FK_cf13d5db347ca7d0d5d9b0a9bde\` FOREIGN KEY (\`admin_id\`) REFERENCES \`admins\`(\`id\`) ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE \`page_template_revisions\` ADD CONSTRAINT \`FK_9d78edf005513b57f5539b47f15\` FOREIGN KEY (\`page_template_id\`) REFERENCES \`page_templates\`(\`id\`) ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE \`page_template_revisions\` ADD CONSTRAINT \`FK_37c98589b7299e54a4252373e6a\` FOREIGN KEY (\`header_logo_file_id\`) REFERENCES \`files\`(\`id\`) ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE \`page_template_revision_questions\` ADD CONSTRAINT \`FK_7c53de06db8ea75c650d15c6bba\` FOREIGN KEY (\`admin_id\`) REFERENCES \`admins\`(\`id\`) ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE \`page_template_revision_questions\` ADD CONSTRAINT \`FK_450037ee30ce570e2eaf2b936d0\` FOREIGN KEY (\`page_template_revision_id\`) REFERENCES \`page_template_revisions\`(\`id\`) ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE \`page_template_revision_limited_unlock_items\` ADD CONSTRAINT \`FK_b6b8fff07915a28b9d9b5e4322e\` FOREIGN KEY (\`admin_id\`) REFERENCES \`admins\`(\`id\`) ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE \`page_template_revision_limited_unlock_items\` ADD CONSTRAINT \`FK_f33bc9362578066f948f5891f30\` FOREIGN KEY (\`page_template_revision_id\`) REFERENCES \`page_template_revisions\`(\`id\`) ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE \`page_template_revision_limited_unlock_items\` ADD CONSTRAINT \`FK_998617ff022917d1df536a2ab01\` FOREIGN KEY (\`item_id\`) REFERENCES \`items\`(\`id\`) ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE \`page_template_revision_items\` ADD CONSTRAINT \`FK_db3a1b60bbf98332c9bd8b1da97\` FOREIGN KEY (\`admin_id\`) REFERENCES \`admins\`(\`id\`) ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE \`page_template_revision_items\` ADD CONSTRAINT \`FK_6f1e3dab60f29e5b43db89642f7\` FOREIGN KEY (\`page_template_revision_id\`) REFERENCES \`page_template_revisions\`(\`id\`) ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE \`page_template_revision_items\` ADD CONSTRAINT \`FK_2f9d036f455be0f6b2f9b72c365\` FOREIGN KEY (\`item_id\`) REFERENCES \`items\`(\`id\`) ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE \`page_template_revision_headers\` ADD CONSTRAINT \`FK_591132b5b0643943a7afdab2303\` FOREIGN KEY (\`admin_id\`) REFERENCES \`admins\`(\`id\`) ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE \`page_template_revision_headers\` ADD CONSTRAINT \`FK_b9d7973bbb67e15fd91fa7a1754\` FOREIGN KEY (\`page_template_revision_id\`) REFERENCES \`page_template_revisions\`(\`id\`) ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE \`page_item_variation_accesses\` ADD CONSTRAINT \`FK_9e6d0db91ceb6a0dabb5a9be100\` FOREIGN KEY (\`admin_id\`) REFERENCES \`admins\`(\`id\`) ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE \`page_item_variation_accesses\` ADD CONSTRAINT \`FK_3d24ce17b5f95b3c342d6e24128\` FOREIGN KEY (\`page_id\`) REFERENCES \`pages\`(\`id\`) ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE \`page_item_variation_accesses\` ADD CONSTRAINT \`FK_e8eec66398f89e9c4bd450524f2\` FOREIGN KEY (\`item_variation_id\`) REFERENCES \`item_variations\`(\`id\`) ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE \`page_accesses\` ADD CONSTRAINT \`FK_edc73c4aac57b04c69b2eabf0f5\` FOREIGN KEY (\`admin_id\`) REFERENCES \`admins\`(\`id\`) ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE \`page_accesses\` ADD CONSTRAINT \`FK_00465cc00f2e0ecb2eadea6c56e\` FOREIGN KEY (\`page_id\`) REFERENCES \`pages\`(\`id\`) ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE \`page_accesses\` DROP FOREIGN KEY \`FK_00465cc00f2e0ecb2eadea6c56e\``,
    );
    await queryRunner.query(
      `ALTER TABLE \`page_accesses\` DROP FOREIGN KEY \`FK_edc73c4aac57b04c69b2eabf0f5\``,
    );
    await queryRunner.query(
      `ALTER TABLE \`page_item_variation_accesses\` DROP FOREIGN KEY \`FK_e8eec66398f89e9c4bd450524f2\``,
    );
    await queryRunner.query(
      `ALTER TABLE \`page_item_variation_accesses\` DROP FOREIGN KEY \`FK_3d24ce17b5f95b3c342d6e24128\``,
    );
    await queryRunner.query(
      `ALTER TABLE \`page_item_variation_accesses\` DROP FOREIGN KEY \`FK_9e6d0db91ceb6a0dabb5a9be100\``,
    );
    await queryRunner.query(
      `ALTER TABLE \`page_template_revision_headers\` DROP FOREIGN KEY \`FK_b9d7973bbb67e15fd91fa7a1754\``,
    );
    await queryRunner.query(
      `ALTER TABLE \`page_template_revision_headers\` DROP FOREIGN KEY \`FK_591132b5b0643943a7afdab2303\``,
    );
    await queryRunner.query(
      `ALTER TABLE \`page_template_revision_items\` DROP FOREIGN KEY \`FK_2f9d036f455be0f6b2f9b72c365\``,
    );
    await queryRunner.query(
      `ALTER TABLE \`page_template_revision_items\` DROP FOREIGN KEY \`FK_6f1e3dab60f29e5b43db89642f7\``,
    );
    await queryRunner.query(
      `ALTER TABLE \`page_template_revision_items\` DROP FOREIGN KEY \`FK_db3a1b60bbf98332c9bd8b1da97\``,
    );
    await queryRunner.query(
      `ALTER TABLE \`page_template_revision_limited_unlock_items\` DROP FOREIGN KEY \`FK_998617ff022917d1df536a2ab01\``,
    );
    await queryRunner.query(
      `ALTER TABLE \`page_template_revision_limited_unlock_items\` DROP FOREIGN KEY \`FK_f33bc9362578066f948f5891f30\``,
    );
    await queryRunner.query(
      `ALTER TABLE \`page_template_revision_limited_unlock_items\` DROP FOREIGN KEY \`FK_b6b8fff07915a28b9d9b5e4322e\``,
    );
    await queryRunner.query(
      `ALTER TABLE \`page_template_revision_questions\` DROP FOREIGN KEY \`FK_450037ee30ce570e2eaf2b936d0\``,
    );
    await queryRunner.query(
      `ALTER TABLE \`page_template_revision_questions\` DROP FOREIGN KEY \`FK_7c53de06db8ea75c650d15c6bba\``,
    );
    await queryRunner.query(
      `ALTER TABLE \`page_template_revisions\` DROP FOREIGN KEY \`FK_37c98589b7299e54a4252373e6a\``,
    );
    await queryRunner.query(
      `ALTER TABLE \`page_template_revisions\` DROP FOREIGN KEY \`FK_9d78edf005513b57f5539b47f15\``,
    );
    await queryRunner.query(
      `ALTER TABLE \`page_template_revisions\` DROP FOREIGN KEY \`FK_cf13d5db347ca7d0d5d9b0a9bde\``,
    );
    await queryRunner.query(
      `ALTER TABLE \`page_templates\` DROP FOREIGN KEY \`FK_20c059cb1b354b1b5b351c11c9c\``,
    );
    await queryRunner.query(
      `ALTER TABLE \`page_templates\` DROP FOREIGN KEY \`FK_43c948012c4ef4154199e7b210c\``,
    );
    await queryRunner.query(
      `ALTER TABLE \`user_mails\` CHANGE \`is_enabled\` \`is_enabled\` tinyint NOT NULL COMMENT 'Enabled flag / logical deletion is separate' DEFAULT '1'`,
    );
    await queryRunner.query(
      `ALTER TABLE \`user_mails\` CHANGE \`is_completed\` \`is_completed\` tinyint NOT NULL COMMENT 'Completed send flag' DEFAULT '0'`,
    );
    await queryRunner.query(
      `ALTER TABLE \`user_mails\` CHANGE \`is_can_send\` \`is_can_send\` tinyint NOT NULL COMMENT 'Can send flag' DEFAULT '0'`,
    );
    await queryRunner.query(
      `ALTER TABLE \`items\` DROP COLUMN \`shipping_method_id\``,
    );
    await queryRunner.query(
      `ALTER TABLE \`items\` ADD \`shipping_method_id\` bigint UNSIGNED NULL COMMENT 'Shipping Method ID'`,
    );
    await queryRunner.query(
      `ALTER TABLE \`items\` DROP COLUMN \`profit_level_count\``,
    );
    await queryRunner.query(
      `ALTER TABLE \`items\` ADD \`profit_level_count\` bigint UNSIGNED NULL COMMENT 'Profit Level Count (null=> No reward, 0=> Retailer, 1=> Higher-level store (1st tier), 2=> Higher-level store (2nd tier))'`,
    );
    await queryRunner.query(
      `ALTER TABLE \`items\` DROP COLUMN \`member_period_type_id\``,
    );
    await queryRunner.query(
      `ALTER TABLE \`items\` ADD \`member_period_type_id\` bigint UNSIGNED NULL COMMENT 'Membership Period Type ID'`,
    );
    await queryRunner.query(
      `ALTER TABLE \`item_labels\` CHANGE \`created_at\` \`created_at\` datetime(6) NOT NULL COMMENT 'Created at' DEFAULT CURRENT_TIMESTAMP(6)`,
    );
    await queryRunner.query(
      `ALTER TABLE \`item_variations\` DROP COLUMN \`member_period_type_id\``,
    );
    await queryRunner.query(
      `ALTER TABLE \`item_variations\` ADD \`member_period_type_id\` bigint UNSIGNED NULL COMMENT 'Membership Period Type ID'`,
    );
    await queryRunner.query(
      `ALTER TABLE \`agents\` CHANGE \`is_enabled\` \`is_enabled\` tinyint NOT NULL COMMENT 'Enabled flag / logical deletion is separate' DEFAULT '1'`,
    );
    await queryRunner.query(
      `ALTER TABLE \`agents\` CHANGE \`is_bonus_setting_enabled\` \`is_bonus_setting_enabled\` tinyint NOT NULL COMMENT 'Bonus setting enabled flag'`,
    );
    await queryRunner.query(`ALTER TABLE \`pages\` DROP COLUMN \`sort_no\``);
    await queryRunner.query(`ALTER TABLE \`pages\` DROP COLUMN \`is_public\``);
    await queryRunner.query(
      `ALTER TABLE \`pages\` DROP COLUMN \`use_page_template_id\``,
    );
    await queryRunner.query(
      `ALTER TABLE \`pages\` ADD \`is_enabled\` tinyint NOT NULL COMMENT 'Active flag / logical deletion is separate' DEFAULT '1'`,
    );
    await queryRunner.query(
      `ALTER TABLE \`pages\` ADD \`is_published\` tinyint NOT NULL COMMENT 'Published status' DEFAULT '0'`,
    );
    await queryRunner.query(
      `ALTER TABLE \`pages\` ADD \`metaDescription\` varchar(255) NULL COMMENT 'Meta description'`,
    );
    await queryRunner.query(
      `ALTER TABLE \`pages\` ADD \`content\` text NULL COMMENT 'Page content'`,
    );
    await queryRunner.query(`DROP TABLE \`page_accesses\``);
    await queryRunner.query(`DROP TABLE \`page_item_variation_accesses\``);
    await queryRunner.query(`DROP TABLE \`page_template_revision_headers\``);
    await queryRunner.query(`DROP TABLE \`page_template_revision_items\``);
    await queryRunner.query(
      `DROP TABLE \`page_template_revision_limited_unlock_items\``,
    );
    await queryRunner.query(`DROP TABLE \`page_template_revision_questions\``);
    await queryRunner.query(`DROP TABLE \`page_template_revisions\``);
    await queryRunner.query(`DROP TABLE \`page_templates\``);
  }
}
