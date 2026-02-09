import { MigrationInterface, QueryRunner } from 'typeorm';

export class AlterAdminOtherFields1762775062100 implements MigrationInterface {
  name = 'AlterAdminOtherFields1762775062100';

  public async up(queryRunner: QueryRunner): Promise<void> {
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
      `ALTER TABLE \`admins\` CHANGE \`payment_method_and_timing\` \`payment_method_and_timing\` text NULL COMMENT 'Payment method and timing text'`,
    );
    await queryRunner.query(
      `ALTER TABLE \`admins\` CHANGE \`about_returns_exchanges_cancellations\` \`about_returns_exchanges_cancellations\` text NULL COMMENT 'About returns, exchanges, and cancellations text'`,
    );
    await queryRunner.query(
      `ALTER TABLE \`admins\` CHANGE \`return_date\` \`return_date\` text NULL COMMENT 'Payment method and timing text'`,
    );
    await queryRunner.query(
      `ALTER TABLE \`admins\` CHANGE \`return_shipping\` \`return_shipping\` text NULL COMMENT 'Payment method and timing text'`,
    );
    await queryRunner.query(
      `ALTER TABLE \`admins\` CHANGE \`product_information_etc\` \`product_information_etc\` text NULL COMMENT 'Product information and etc text'`,
    );
    await queryRunner.query(
      `ALTER TABLE \`admins\` CHANGE \`secondhand_dealer\` \`secondhand_dealer\` text NULL COMMENT 'Product information and etc text'`,
    );
    await queryRunner.query(
      `ALTER TABLE \`admins\` CHANGE \`is_sale_passed_to_parent\` \`is_sale_passed_to_parent\` text NULL COMMENT 'Is sale passed to parent text'`,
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
      `ALTER TABLE \`admins\` CHANGE \`is_sale_passed_to_parent\` \`is_sale_passed_to_parent\` text NOT NULL COMMENT 'Is sale passed to parent text'`,
    );
    await queryRunner.query(
      `ALTER TABLE \`admins\` CHANGE \`secondhand_dealer\` \`secondhand_dealer\` text NOT NULL COMMENT 'Product information and etc text'`,
    );
    await queryRunner.query(
      `ALTER TABLE \`admins\` CHANGE \`product_information_etc\` \`product_information_etc\` text NOT NULL COMMENT 'Product information and etc text'`,
    );
    await queryRunner.query(
      `ALTER TABLE \`admins\` CHANGE \`return_shipping\` \`return_shipping\` text NOT NULL COMMENT 'Payment method and timing text'`,
    );
    await queryRunner.query(
      `ALTER TABLE \`admins\` CHANGE \`return_date\` \`return_date\` text NOT NULL COMMENT 'Payment method and timing text'`,
    );
    await queryRunner.query(
      `ALTER TABLE \`admins\` CHANGE \`about_returns_exchanges_cancellations\` \`about_returns_exchanges_cancellations\` text NOT NULL COMMENT 'About returns, exchanges, and cancellations text'`,
    );
    await queryRunner.query(
      `ALTER TABLE \`admins\` CHANGE \`payment_method_and_timing\` \`payment_method_and_timing\` text NOT NULL COMMENT 'Payment method and timing text'`,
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
  }
}
