import { MigrationInterface, QueryRunner } from 'typeorm';

export class AlterDomainTable1763875409214 implements MigrationInterface {
  name = 'AlterDomainTable1763875409214';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE \`domains\` ADD \`is_ses_applicable\` tinyint NULL COMMENT 'Is SES applicable'`,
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
    await queryRunner.query(
      `ALTER TABLE \`domains\` ADD CONSTRAINT \`FK_0e45d14f775074a28e6b9498f59\` FOREIGN KEY (\`parent_domain_id\`) REFERENCES \`domains\`(\`id\`) ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE \`domains\` DROP FOREIGN KEY \`FK_0e45d14f775074a28e6b9498f59\``,
    );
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
      `ALTER TABLE \`domains\` DROP COLUMN \`is_ses_applicable\``,
    );
  }
}
