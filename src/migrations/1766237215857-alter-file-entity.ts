import { MigrationInterface, QueryRunner } from 'typeorm';

export class AlterFileEntity1766237215857 implements MigrationInterface {
  name = 'AlterFileEntity1766237215857';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`ALTER TABLE \`files\` ADD \`size\` int NOT NULL`);
    await queryRunner.query(
      `ALTER TABLE \`files\` ADD \`extension\` varchar(10) NOT NULL`,
    );
    await queryRunner.query(
      `ALTER TABLE \`item_labels\` CHANGE \`created_at\` \`created_at\` datetime(6) NOT NULL COMMENT 'Created at' DEFAULT CURRENT_TIMESTAMP(6)`,
    );
    await queryRunner.query(
      `ALTER TABLE \`agent_profits\` CHANGE \`is_enabled\` \`is_enabled\` tinyint(1) NOT NULL DEFAULT '1'`,
    );
    await queryRunner.query(
      `ALTER TABLE \`agents\` CHANGE \`is_bonus_setting_enabled\` \`is_bonus_setting_enabled\` tinyint(1) NOT NULL COMMENT 'Bonus setting enabled flag'`,
    );
    await queryRunner.query(
      `ALTER TABLE \`agents\` CHANGE \`is_enabled\` \`is_enabled\` tinyint(1) NOT NULL COMMENT 'Enabled flag / logical deletion is separate' DEFAULT 1`,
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
      `ALTER TABLE \`user_mails\` CHANGE \`is_enabled\` \`is_enabled\` tinyint NOT NULL COMMENT 'Enabled flag / logical deletion is separate' DEFAULT '1'`,
    );
    await queryRunner.query(
      `ALTER TABLE \`user_mails\` CHANGE \`is_completed\` \`is_completed\` tinyint NOT NULL COMMENT 'Completed send flag' DEFAULT '0'`,
    );
    await queryRunner.query(
      `ALTER TABLE \`user_mails\` CHANGE \`is_can_send\` \`is_can_send\` tinyint NOT NULL COMMENT 'Can send flag' DEFAULT '0'`,
    );
    await queryRunner.query(
      `ALTER TABLE \`agents\` CHANGE \`is_enabled\` \`is_enabled\` tinyint NOT NULL COMMENT 'Enabled flag / logical deletion is separate' DEFAULT '1'`,
    );
    await queryRunner.query(
      `ALTER TABLE \`agents\` CHANGE \`is_bonus_setting_enabled\` \`is_bonus_setting_enabled\` tinyint NOT NULL COMMENT 'Bonus setting enabled flag'`,
    );
    await queryRunner.query(
      `ALTER TABLE \`agent_profits\` CHANGE \`is_enabled\` \`is_enabled\` tinyint NOT NULL DEFAULT '1'`,
    );
    await queryRunner.query(
      `ALTER TABLE \`item_labels\` CHANGE \`created_at\` \`created_at\` datetime(6) NOT NULL COMMENT 'Created at' DEFAULT CURRENT_TIMESTAMP(6)`,
    );
    await queryRunner.query(`ALTER TABLE \`files\` DROP COLUMN \`extension\``);
    await queryRunner.query(`ALTER TABLE \`files\` DROP COLUMN \`size\``);
  }
}
