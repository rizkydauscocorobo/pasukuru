import { MigrationInterface, QueryRunner } from 'typeorm';

export class AlterPageRevisionHeader1759753555417
  implements MigrationInterface
{
  name = 'AlterPageRevisionHeader1759753555417';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE \`page_template_revision_headers\` ADD \`is_external_link\` tinyint NOT NULL DEFAULT 0`,
    );
    await queryRunner.query(
      `ALTER TABLE \`page_template_revision_headers\` ADD \`is_agent_referal\` tinyint NOT NULL DEFAULT 0`,
    );
    await queryRunner.query(
      `ALTER TABLE \`page_template_revision_headers\` ADD \`page_link_id\` int NULL COMMENT 'Page link ID'`,
    );
    await queryRunner.query(
      `ALTER TABLE \`page_template_revision_headers\` ADD \`external_category_id\` int NULL`,
    );
    await queryRunner.query(
      `ALTER TABLE \`page_template_revision_headers\` ADD \`item_link_id\` int NULL COMMENT 'Item link ID'`,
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
      `ALTER TABLE \`page_templates\` CHANGE \`is_enabled\` \`is_enabled\` tinyint(1) NOT NULL COMMENT '有効フラグ/論理削除は別' DEFAULT 1`,
    );
    await queryRunner.query(
      `ALTER TABLE \`page_template_revision_limited_unlock_items\` CHANGE \`is_enabled\` \`is_enabled\` tinyint(1) NOT NULL COMMENT 'Enabled flag / logical deletion is separate' DEFAULT 1`,
    );
    await queryRunner.query(
      `ALTER TABLE \`page_item_variation_accesses\` CHANGE \`is_enabled\` \`is_enabled\` tinyint(1) NOT NULL COMMENT 'Enabled flag / logical deletion is separate' DEFAULT 1`,
    );
    await queryRunner.query(
      `ALTER TABLE \`page_accesses\` CHANGE \`is_enabled\` \`is_enabled\` tinyint(1) NOT NULL COMMENT 'Enabled flag / logical deletion is separate' DEFAULT 1`,
    );
    await queryRunner.query(
      `ALTER TABLE \`page_template_revision_headers\` ADD CONSTRAINT \`FK_3ebbbe1c367507e8f8b6f910fbb\` FOREIGN KEY (\`page_link_id\`) REFERENCES \`pages\`(\`id\`) ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE \`page_template_revision_headers\` ADD CONSTRAINT \`FK_42fba3dd18e46f4d5aa6527a5d7\` FOREIGN KEY (\`external_category_id\`) REFERENCES \`categories\`(\`id\`) ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE \`page_template_revision_headers\` ADD CONSTRAINT \`FK_e3f2412c1a2acb952ce3d8d4372\` FOREIGN KEY (\`item_link_id\`) REFERENCES \`items\`(\`id\`) ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE \`page_template_revision_headers\` DROP FOREIGN KEY \`FK_e3f2412c1a2acb952ce3d8d4372\``,
    );
    await queryRunner.query(
      `ALTER TABLE \`page_template_revision_headers\` DROP FOREIGN KEY \`FK_42fba3dd18e46f4d5aa6527a5d7\``,
    );
    await queryRunner.query(
      `ALTER TABLE \`page_template_revision_headers\` DROP FOREIGN KEY \`FK_3ebbbe1c367507e8f8b6f910fbb\``,
    );
    await queryRunner.query(
      `ALTER TABLE \`page_accesses\` CHANGE \`is_enabled\` \`is_enabled\` tinyint NOT NULL COMMENT 'Enabled flag / logical deletion is separate' DEFAULT '1'`,
    );
    await queryRunner.query(
      `ALTER TABLE \`page_item_variation_accesses\` CHANGE \`is_enabled\` \`is_enabled\` tinyint NOT NULL COMMENT 'Enabled flag / logical deletion is separate' DEFAULT '1'`,
    );
    await queryRunner.query(
      `ALTER TABLE \`page_template_revision_limited_unlock_items\` CHANGE \`is_enabled\` \`is_enabled\` tinyint NOT NULL COMMENT 'Enabled flag / logical deletion is separate' DEFAULT '1'`,
    );
    await queryRunner.query(
      `ALTER TABLE \`page_templates\` CHANGE \`is_enabled\` \`is_enabled\` tinyint NOT NULL COMMENT '有効フラグ/論理削除は別' DEFAULT '1'`,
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
      `ALTER TABLE \`page_template_revision_headers\` DROP COLUMN \`item_link_id\``,
    );
    await queryRunner.query(
      `ALTER TABLE \`page_template_revision_headers\` DROP COLUMN \`external_category_id\``,
    );
    await queryRunner.query(
      `ALTER TABLE \`page_template_revision_headers\` DROP COLUMN \`page_link_id\``,
    );
    await queryRunner.query(
      `ALTER TABLE \`page_template_revision_headers\` DROP COLUMN \`is_agent_referal\``,
    );
    await queryRunner.query(
      `ALTER TABLE \`page_template_revision_headers\` DROP COLUMN \`is_external_link\``,
    );
  }
}
