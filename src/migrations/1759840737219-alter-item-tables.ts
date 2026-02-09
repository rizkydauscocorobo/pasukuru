import { MigrationInterface, QueryRunner } from 'typeorm';

export class AlterItemTables1759840737219 implements MigrationInterface {
  name = 'AlterItemTables1759840737219';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE \`item_options\` CHANGE \`is_enabled\` \`is_enabled\` tinyint NOT NULL COMMENT 'Enabled Flag / Logical Deletion is separate' DEFAULT 1`,
    );
    await queryRunner.query(
      `ALTER TABLE \`item_option_values\` CHANGE \`is_enabled\` \`is_enabled\` tinyint NOT NULL COMMENT 'Enabled Flag / Logical Deletion is separate' DEFAULT 1`,
    );
    await queryRunner.query(
      `ALTER TABLE \`item_variation_images\` CHANGE \`is_enabled\` \`is_enabled\` tinyint NOT NULL COMMENT 'Enabled Flag / Logical Deletion is separate' DEFAULT 1`,
    );
    await queryRunner.query(
      `ALTER TABLE \`agents\` CHANGE \`is_bonus_setting_enabled\` \`is_bonus_setting_enabled\` tinyint(1) NOT NULL COMMENT 'Bonus setting enabled flag'`,
    );
    await queryRunner.query(
      `ALTER TABLE \`agents\` CHANGE \`is_enabled\` \`is_enabled\` tinyint(1) NOT NULL COMMENT 'Enabled flag / logical deletion is separate' DEFAULT 1`,
    );
    await queryRunner.query(
      `ALTER TABLE \`item_variation_profits\` CHANGE \`is_enabled\` \`is_enabled\` tinyint NOT NULL COMMENT 'Enabled Flag' DEFAULT 1`,
    );
    await queryRunner.query(
      `ALTER TABLE \`item_labels\` CHANGE \`created_at\` \`created_at\` datetime(6) NOT NULL COMMENT 'Created at' DEFAULT CURRENT_TIMESTAMP(6)`,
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
      `ALTER TABLE \`page_templates\` CHANGE \`is_enabled\` \`is_enabled\` tinyint(1) NOT NULL COMMENT '有効フラグ/論理削除は別' DEFAULT 1`,
    );
    await queryRunner.query(
      `ALTER TABLE \`page_template_revision_questions\` CHANGE \`is_enabled\` \`is_enabled\` tinyint(1) NOT NULL COMMENT 'Enabled flag / logical deletion is separate' DEFAULT 1`,
    );
    await queryRunner.query(
      `ALTER TABLE \`page_template_revision_headers\` CHANGE \`is_target_blank\` \`is_target_blank\` tinyint(1) NOT NULL COMMENT 'Open in a new tab' DEFAULT 0`,
    );
    await queryRunner.query(
      `ALTER TABLE \`page_template_revision_headers\` CHANGE \`is_enabled\` \`is_enabled\` tinyint(1) NOT NULL COMMENT 'Enabled flag / logical deletion is separate' DEFAULT 1`,
    );
    await queryRunner.query(
      `ALTER TABLE \`page_template_revision_items\` CHANGE \`is_enabled\` \`is_enabled\` tinyint(1) NOT NULL COMMENT 'Enabled flag / logical deletion is separate' DEFAULT 1`,
    );
    await queryRunner.query(
      `ALTER TABLE \`page_template_revisions\` CHANGE \`is_enabled\` \`is_enabled\` tinyint(1) NOT NULL COMMENT 'Enabled flag / logical deletion is separate' DEFAULT 1`,
    );
    await queryRunner.query(
      `ALTER TABLE \`page_template_revision_limited_unlock_items\` CHANGE \`is_enabled\` \`is_enabled\` tinyint(1) NOT NULL COMMENT 'Enabled flag / logical deletion is separate' DEFAULT 1`,
    );
    await queryRunner.query(
      `ALTER TABLE \`page_accesses\` CHANGE \`is_enabled\` \`is_enabled\` tinyint(1) NOT NULL COMMENT 'Enabled flag / logical deletion is separate' DEFAULT 1`,
    );
    await queryRunner.query(
      `ALTER TABLE \`page_item_variation_accesses\` CHANGE \`is_enabled\` \`is_enabled\` tinyint(1) NOT NULL COMMENT 'Enabled flag / logical deletion is separate' DEFAULT 1`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE \`page_item_variation_accesses\` CHANGE \`is_enabled\` \`is_enabled\` tinyint NOT NULL COMMENT 'Enabled flag / logical deletion is separate' DEFAULT '1'`,
    );
    await queryRunner.query(
      `ALTER TABLE \`page_accesses\` CHANGE \`is_enabled\` \`is_enabled\` tinyint NOT NULL COMMENT 'Enabled flag / logical deletion is separate' DEFAULT '1'`,
    );
    await queryRunner.query(
      `ALTER TABLE \`page_template_revision_limited_unlock_items\` CHANGE \`is_enabled\` \`is_enabled\` tinyint NOT NULL COMMENT 'Enabled flag / logical deletion is separate' DEFAULT '1'`,
    );
    await queryRunner.query(
      `ALTER TABLE \`page_template_revisions\` CHANGE \`is_enabled\` \`is_enabled\` tinyint NOT NULL COMMENT 'Enabled flag / logical deletion is separate' DEFAULT '1'`,
    );
    await queryRunner.query(
      `ALTER TABLE \`page_template_revision_items\` CHANGE \`is_enabled\` \`is_enabled\` tinyint NOT NULL COMMENT 'Enabled flag / logical deletion is separate' DEFAULT '1'`,
    );
    await queryRunner.query(
      `ALTER TABLE \`page_template_revision_headers\` CHANGE \`is_enabled\` \`is_enabled\` tinyint NOT NULL COMMENT 'Enabled flag / logical deletion is separate' DEFAULT '1'`,
    );
    await queryRunner.query(
      `ALTER TABLE \`page_template_revision_headers\` CHANGE \`is_target_blank\` \`is_target_blank\` tinyint NOT NULL COMMENT 'Open in a new tab' DEFAULT '0'`,
    );
    await queryRunner.query(
      `ALTER TABLE \`page_template_revision_questions\` CHANGE \`is_enabled\` \`is_enabled\` tinyint NOT NULL COMMENT 'Enabled flag / logical deletion is separate' DEFAULT '1'`,
    );
    await queryRunner.query(
      `ALTER TABLE \`page_templates\` CHANGE \`is_enabled\` \`is_enabled\` tinyint NOT NULL COMMENT '有効フラグ/論理削除は別' DEFAULT '1'`,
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
      `ALTER TABLE \`item_labels\` CHANGE \`created_at\` \`created_at\` datetime(6) NOT NULL COMMENT 'Created at' DEFAULT CURRENT_TIMESTAMP(6)`,
    );
    await queryRunner.query(
      `ALTER TABLE \`item_variation_profits\` CHANGE \`is_enabled\` \`is_enabled\` tinyint NOT NULL COMMENT 'Enabled Flag'`,
    );
    await queryRunner.query(
      `ALTER TABLE \`agents\` CHANGE \`is_enabled\` \`is_enabled\` tinyint NOT NULL COMMENT 'Enabled flag / logical deletion is separate' DEFAULT '1'`,
    );
    await queryRunner.query(
      `ALTER TABLE \`agents\` CHANGE \`is_bonus_setting_enabled\` \`is_bonus_setting_enabled\` tinyint NOT NULL COMMENT 'Bonus setting enabled flag'`,
    );
    await queryRunner.query(
      `ALTER TABLE \`item_variation_images\` CHANGE \`is_enabled\` \`is_enabled\` tinyint NOT NULL COMMENT 'Enabled Flag / Logical Deletion is separate'`,
    );
    await queryRunner.query(
      `ALTER TABLE \`item_option_values\` CHANGE \`is_enabled\` \`is_enabled\` tinyint NOT NULL COMMENT 'Enabled Flag / Logical Deletion is separate'`,
    );
    await queryRunner.query(
      `ALTER TABLE \`item_options\` CHANGE \`is_enabled\` \`is_enabled\` tinyint NOT NULL COMMENT 'Enabled Flag / Logical Deletion is separate'`,
    );
  }
}
