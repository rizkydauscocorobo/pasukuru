import { MigrationInterface, QueryRunner } from 'typeorm';

export class AlterPages1760012373236 implements MigrationInterface {
  name = 'AlterPages1760012373236';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `CREATE TABLE \`page_components\` (\`id\` int NOT NULL AUTO_INCREMENT COMMENT 'ID', \`version_id\` int NOT NULL COMMENT 'Version ID', \`component_name\` varchar(255) NOT NULL COMMENT 'Component name', \`component_type\` varchar(255) NOT NULL COMMENT 'Component type', \`component_definition\` json NULL COMMENT 'Component definition', \`html_definition\` text NULL COMMENT 'HTML definition', \`created_at\` datetime(6) NULL DEFAULT CURRENT_TIMESTAMP(6), \`updated_at\` datetime(6) NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6), \`deleted_at\` datetime(6) NULL, PRIMARY KEY (\`id\`)) ENGINE=InnoDB`,
    );
    await queryRunner.query(
      `CREATE TABLE \`page_versions\` (\`id\` int NOT NULL AUTO_INCREMENT COMMENT 'ID', \`page_id\` int NOT NULL COMMENT 'Page ID', \`is_in_used\` tinyint NOT NULL COMMENT 'In used flag' DEFAULT 0, \`created_at\` datetime(6) NULL DEFAULT CURRENT_TIMESTAMP(6), \`updated_at\` datetime(6) NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6), \`deleted_at\` datetime(6) NULL, PRIMARY KEY (\`id\`)) ENGINE=InnoDB`,
    );
    await queryRunner.query(`ALTER TABLE \`pages\` DROP COLUMN \`title\``);
    await queryRunner.query(
      `ALTER TABLE \`pages\` DROP COLUMN \`use_page_template_id\``,
    );
    await queryRunner.query(`ALTER TABLE \`pages\` DROP COLUMN \`is_public\``);
    await queryRunner.query(`ALTER TABLE \`pages\` DROP COLUMN \`sort_no\``);
    await queryRunner.query(
      `ALTER TABLE \`pages\` ADD \`page_name\` varchar(255) NOT NULL COMMENT 'Page title'`,
    );
    await queryRunner.query(
      `ALTER TABLE \`pages\` ADD \`published_page_version_id\` int NULL COMMENT 'Use page template ID'`,
    );
    await queryRunner.query(
      `ALTER TABLE \`pages\` ADD UNIQUE INDEX \`IDX_bdaeab13e68fc7bfaa6946563e\` (\`published_page_version_id\`)`,
    );
    await queryRunner.query(
      `ALTER TABLE \`pages\` ADD \`visibility\` varchar(255) NOT NULL COMMENT 'Visibility' DEFAULT 'PRIVATE'`,
    );
    await queryRunner.query(
      `ALTER TABLE \`agents\` CHANGE \`is_bonus_setting_enabled\` \`is_bonus_setting_enabled\` tinyint(1) NOT NULL COMMENT 'Bonus setting enabled flag'`,
    );
    await queryRunner.query(
      `ALTER TABLE \`agents\` CHANGE \`is_enabled\` \`is_enabled\` tinyint(1) NOT NULL COMMENT 'Enabled flag / logical deletion is separate' DEFAULT 1`,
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
      `ALTER TABLE \`page_item_variation_accesses\` CHANGE \`is_enabled\` \`is_enabled\` tinyint(1) NOT NULL COMMENT 'Enabled flag / logical deletion is separate' DEFAULT 1`,
    );
    await queryRunner.query(
      `ALTER TABLE \`page_accesses\` CHANGE \`is_enabled\` \`is_enabled\` tinyint(1) NOT NULL COMMENT 'Enabled flag / logical deletion is separate' DEFAULT 1`,
    );
    await queryRunner.query(
      `CREATE UNIQUE INDEX \`REL_bdaeab13e68fc7bfaa6946563e\` ON \`pages\` (\`published_page_version_id\`)`,
    );
    await queryRunner.query(
      `ALTER TABLE \`page_components\` ADD CONSTRAINT \`FK_7f403d7e9d7b3ebb062fab538d5\` FOREIGN KEY (\`version_id\`) REFERENCES \`page_versions\`(\`id\`) ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE \`page_versions\` ADD CONSTRAINT \`FK_e0797ec63e135341486d20ab68b\` FOREIGN KEY (\`page_id\`) REFERENCES \`pages\`(\`id\`) ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE \`pages\` ADD CONSTRAINT \`FK_bdaeab13e68fc7bfaa6946563e1\` FOREIGN KEY (\`published_page_version_id\`) REFERENCES \`page_versions\`(\`id\`) ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE \`pages\` DROP FOREIGN KEY \`FK_bdaeab13e68fc7bfaa6946563e1\``,
    );
    await queryRunner.query(
      `ALTER TABLE \`page_versions\` DROP FOREIGN KEY \`FK_e0797ec63e135341486d20ab68b\``,
    );
    await queryRunner.query(
      `ALTER TABLE \`page_components\` DROP FOREIGN KEY \`FK_7f403d7e9d7b3ebb062fab538d5\``,
    );
    await queryRunner.query(
      `DROP INDEX \`REL_bdaeab13e68fc7bfaa6946563e\` ON \`pages\``,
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
      `ALTER TABLE \`item_labels\` CHANGE \`created_at\` \`created_at\` datetime(6) NOT NULL COMMENT 'Created at' DEFAULT CURRENT_TIMESTAMP(6)`,
    );
    await queryRunner.query(
      `ALTER TABLE \`agents\` CHANGE \`is_enabled\` \`is_enabled\` tinyint NOT NULL COMMENT 'Enabled flag / logical deletion is separate' DEFAULT '1'`,
    );
    await queryRunner.query(
      `ALTER TABLE \`agents\` CHANGE \`is_bonus_setting_enabled\` \`is_bonus_setting_enabled\` tinyint NOT NULL COMMENT 'Bonus setting enabled flag'`,
    );
    await queryRunner.query(`ALTER TABLE \`pages\` DROP COLUMN \`visibility\``);
    await queryRunner.query(
      `ALTER TABLE \`pages\` DROP INDEX \`IDX_bdaeab13e68fc7bfaa6946563e\``,
    );
    await queryRunner.query(
      `ALTER TABLE \`pages\` DROP COLUMN \`published_page_version_id\``,
    );
    await queryRunner.query(`ALTER TABLE \`pages\` DROP COLUMN \`page_name\``);
    await queryRunner.query(
      `ALTER TABLE \`pages\` ADD \`sort_no\` int NOT NULL COMMENT 'Sort number' DEFAULT '0'`,
    );
    await queryRunner.query(
      `ALTER TABLE \`pages\` ADD \`is_public\` tinyint NOT NULL COMMENT 'Published status' DEFAULT '0'`,
    );
    await queryRunner.query(
      `ALTER TABLE \`pages\` ADD \`use_page_template_id\` int NOT NULL COMMENT 'Use page template ID'`,
    );
    await queryRunner.query(
      `ALTER TABLE \`pages\` ADD \`title\` varchar(255) NOT NULL COMMENT 'Page title'`,
    );
    await queryRunner.query(`DROP TABLE \`page_versions\``);
    await queryRunner.query(`DROP TABLE \`page_components\``);
  }
}
