import { MigrationInterface, QueryRunner } from 'typeorm';

export class AlterDomainTable1762602787107 implements MigrationInterface {
  name = 'AlterDomainTable1762602787107';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE \`domains\` ADD \`parent_domain_id\` int NULL COMMENT 'Parent domain ID'`,
    );
    await queryRunner.query(
      `ALTER TABLE \`domains\` ADD \`operation_id\` varchar(255) NULL COMMENT 'Operation ID'`,
    );
    await queryRunner.query(
      `ALTER TABLE \`domains\` ADD \`email\` varchar(255) NULL COMMENT 'Email'`,
    );
    await queryRunner.query(
      `ALTER TABLE \`domains\` ADD \`dns\` text NULL COMMENT 'DNS'`,
    );
    await queryRunner.query(
      `ALTER TABLE \`domains\` ADD \`hosted_zone_id\` varchar(255) NULL COMMENT 'Hosted zone ID'`,
    );
    await queryRunner.query(
      `ALTER TABLE \`domains\` ADD \`domain_ses_register_status_type_id\` int NULL COMMENT 'Domain SES register status type ID'`,
    );
    await queryRunner.query(
      `ALTER TABLE \`domains\` ADD \`domain_register_status_type_id\` int NULL COMMENT 'Domain register status type ID'`,
    );
    await queryRunner.query(
      `ALTER TABLE \`domains\` ADD \`is_host_zone_applicable\` tinyint NULL COMMENT 'Is host zone applicable'`,
    );
    await queryRunner.query(
      `ALTER TABLE \`domains\` ADD \`is_ssl_applicable\` tinyint NULL COMMENT 'Is SSL applicable'`,
    );
    await queryRunner.query(
      `ALTER TABLE \`domains\` ADD \`is_server_applicable\` tinyint NULL COMMENT 'Is server applicable'`,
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
      `ALTER TABLE \`page_item_variation_accesses\` CHANGE \`is_enabled\` \`is_enabled\` tinyint(1) NOT NULL COMMENT 'Enabled flag / logical deletion is separate' DEFAULT 1`,
    );
    await queryRunner.query(
      `ALTER TABLE \`page_accesses\` CHANGE \`is_enabled\` \`is_enabled\` tinyint(1) NOT NULL COMMENT 'Enabled flag / logical deletion is separate' DEFAULT 1`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE \`page_accesses\` CHANGE \`is_enabled\` \`is_enabled\` tinyint NOT NULL COMMENT 'Enabled flag / logical deletion is separate' DEFAULT '1'`,
    );
    await queryRunner.query(
      `ALTER TABLE \`page_item_variation_accesses\` CHANGE \`is_enabled\` \`is_enabled\` tinyint NOT NULL COMMENT 'Enabled flag / logical deletion is separate' DEFAULT '1'`,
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
    await queryRunner.query(
      `ALTER TABLE \`domains\` DROP COLUMN \`is_server_applicable\``,
    );
    await queryRunner.query(
      `ALTER TABLE \`domains\` DROP COLUMN \`is_ssl_applicable\``,
    );
    await queryRunner.query(
      `ALTER TABLE \`domains\` DROP COLUMN \`is_host_zone_applicable\``,
    );
    await queryRunner.query(
      `ALTER TABLE \`domains\` DROP COLUMN \`domain_register_status_type_id\``,
    );
    await queryRunner.query(
      `ALTER TABLE \`domains\` DROP COLUMN \`domain_ses_register_status_type_id\``,
    );
    await queryRunner.query(
      `ALTER TABLE \`domains\` DROP COLUMN \`hosted_zone_id\``,
    );
    await queryRunner.query(`ALTER TABLE \`domains\` DROP COLUMN \`dns\``);
    await queryRunner.query(`ALTER TABLE \`domains\` DROP COLUMN \`email\``);
    await queryRunner.query(
      `ALTER TABLE \`domains\` DROP COLUMN \`operation_id\``,
    );
    await queryRunner.query(
      `ALTER TABLE \`domains\` DROP COLUMN \`parent_domain_id\``,
    );
  }
}
