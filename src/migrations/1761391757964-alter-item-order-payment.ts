import { MigrationInterface, QueryRunner } from 'typeorm';

export class AlterItemOrderPayment1761391757964 implements MigrationInterface {
  name = 'AlterItemOrderPayment1761391757964';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE \`order_payments\` DROP COLUMN \`stripe_invoice_id\``,
    );
    await queryRunner.query(
      `ALTER TABLE \`order_payments\` DROP COLUMN \`stripe_charge_id\``,
    );
    await queryRunner.query(
      `ALTER TABLE \`order_payments\` DROP COLUMN \`stripe_subscription_id\``,
    );
    await queryRunner.query(
      `ALTER TABLE \`items\` ADD \`membership_cycle_id\` int NULL COMMENT 'Membership Cycle ID'`,
    );
    await queryRunner.query(
      `ALTER TABLE \`order_payments\` ADD \`installment_number\` int NULL COMMENT 'Installment number'`,
    );
    await queryRunner.query(
      `ALTER TABLE \`order_payments\` ADD \`installment_amount\` int NULL COMMENT 'Installment amount'`,
    );
    await queryRunner.query(
      `ALTER TABLE \`order_payments\` ADD \`installment_due_date\` datetime NULL COMMENT 'Installment due date'`,
    );
    await queryRunner.query(
      `ALTER TABLE \`orders\` ADD \`is_installment\` tinyint NOT NULL COMMENT 'Installment flag' DEFAULT 0`,
    );
    await queryRunner.query(
      `ALTER TABLE \`orders\` ADD \`installment_cycle_id\` int NULL COMMENT 'Installment cycle ID'`,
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
      `ALTER TABLE \`item_labels\` CHANGE \`created_at\` \`created_at\` datetime(6) NOT NULL COMMENT 'Created at' DEFAULT CURRENT_TIMESTAMP(6)`,
    );
    await queryRunner.query(
      `ALTER TABLE \`agents\` CHANGE \`is_enabled\` \`is_enabled\` tinyint NOT NULL COMMENT 'Enabled flag / logical deletion is separate' DEFAULT '1'`,
    );
    await queryRunner.query(
      `ALTER TABLE \`agents\` CHANGE \`is_bonus_setting_enabled\` \`is_bonus_setting_enabled\` tinyint NOT NULL COMMENT 'Bonus setting enabled flag'`,
    );
    await queryRunner.query(
      `ALTER TABLE \`orders\` DROP COLUMN \`installment_cycle_id\``,
    );
    await queryRunner.query(
      `ALTER TABLE \`orders\` DROP COLUMN \`is_installment\``,
    );
    await queryRunner.query(
      `ALTER TABLE \`order_payments\` DROP COLUMN \`installment_due_date\``,
    );
    await queryRunner.query(
      `ALTER TABLE \`order_payments\` DROP COLUMN \`installment_amount\``,
    );
    await queryRunner.query(
      `ALTER TABLE \`order_payments\` DROP COLUMN \`installment_number\``,
    );
    await queryRunner.query(
      `ALTER TABLE \`items\` DROP COLUMN \`membership_cycle_id\``,
    );
    await queryRunner.query(
      `ALTER TABLE \`order_payments\` ADD \`stripe_subscription_id\` varchar(255) NULL COMMENT 'Stripe Subscription ID'`,
    );
    await queryRunner.query(
      `ALTER TABLE \`order_payments\` ADD \`stripe_charge_id\` varchar(255) NULL COMMENT 'Stripe Charge ID'`,
    );
    await queryRunner.query(
      `ALTER TABLE \`order_payments\` ADD \`stripe_invoice_id\` varchar(255) NULL COMMENT 'Stripe Invoice ID'`,
    );
  }
}
