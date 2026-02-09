import { MigrationInterface, QueryRunner } from 'typeorm';

export class AlterOrders1759942018450 implements MigrationInterface {
  name = 'AlterOrders1759942018450';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `CREATE TABLE \`order_item_variation_item_option_values\` (\`id\` int NOT NULL AUTO_INCREMENT, \`admin_id\` int NOT NULL COMMENT '管理者ID', \`order_item_variation_id\` int NOT NULL COMMENT '注文アイテムバリエーションID', \`item_option_value_id\` int NOT NULL COMMENT 'アイテムオプション値ID', \`is_enabled\` tinyint NOT NULL COMMENT '有効フラグ', \`created_at\` datetime(6) NOT NULL COMMENT '作成日時' DEFAULT CURRENT_TIMESTAMP(6), \`updated_at\` datetime(6) NOT NULL COMMENT '更新日時' DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6), \`deleted_at\` datetime(6) NULL COMMENT '削除日時', PRIMARY KEY (\`id\`)) ENGINE=InnoDB`,
    );
    await queryRunner.query(
      `ALTER TABLE \`order_item_variations\` DROP COLUMN \`price\``,
    );
    await queryRunner.query(
      `ALTER TABLE \`orders\` DROP COLUMN \`subscription_id\``,
    );
    await queryRunner.query(
      `ALTER TABLE \`orders\` DROP COLUMN \`order_user_company_department\``,
    );
    await queryRunner.query(
      `ALTER TABLE \`orders\` DROP COLUMN \`order_user_company_position\``,
    );
    await queryRunner.query(
      `ALTER TABLE \`orders\` DROP COLUMN \`order_user_zip\``,
    );
    await queryRunner.query(
      `ALTER TABLE \`orders\` DROP COLUMN \`order_user_address1\``,
    );
    await queryRunner.query(
      `ALTER TABLE \`orders\` DROP COLUMN \`order_user_address2\``,
    );
    await queryRunner.query(
      `ALTER TABLE \`orders\` DROP COLUMN \`orderUserMemo\``,
    );
    await queryRunner.query(
      `ALTER TABLE \`item_labels\` CHANGE \`created_at\` \`created_at\` datetime(6) NOT NULL COMMENT 'Created at' DEFAULT CURRENT_TIMESTAMP(6)`,
    );
    await queryRunner.query(
      `ALTER TABLE \`order_sales\` DROP FOREIGN KEY \`FK_3e4f0965ef34663ab2f8f8efb8e\``,
    );
    await queryRunner.query(
      `ALTER TABLE \`order_sales\` DROP FOREIGN KEY \`FK_bbb8fe6b4ee30bda1d9db3dfa53\``,
    );
    await queryRunner.query(
      `ALTER TABLE \`order_sales\` DROP FOREIGN KEY \`FK_2fb868e18eb4706226c3cbfcf0a\``,
    );
    await queryRunner.query(
      `ALTER TABLE \`order_sales\` DROP FOREIGN KEY \`FK_13d6ec9458cb41f474991e543f8\``,
    );
    await queryRunner.query(
      `ALTER TABLE \`order_sales\` DROP FOREIGN KEY \`FK_bbab19bf7dacd2404501a123c06\``,
    );
    await queryRunner.query(
      `ALTER TABLE \`order_sales\` CHANGE \`admin_id\` \`admin_id\` int NOT NULL COMMENT 'Admin ID'`,
    );
    await queryRunner.query(
      `ALTER TABLE \`order_sales\` CHANGE \`order_id\` \`order_id\` int NOT NULL COMMENT 'Order ID'`,
    );
    await queryRunner.query(
      `ALTER TABLE \`order_sales\` CHANGE \`name\` \`name\` varchar(255) NOT NULL COMMENT 'Sale name'`,
    );
    await queryRunner.query(
      `ALTER TABLE \`order_sales\` CHANGE \`price\` \`price\` int NOT NULL COMMENT 'Amount' DEFAULT '0'`,
    );
    await queryRunner.query(
      `ALTER TABLE \`order_sales\` CHANGE \`quantity\` \`quantity\` int NOT NULL COMMENT 'Quantity' DEFAULT '1'`,
    );
    await queryRunner.query(
      `ALTER TABLE \`order_sales\` CHANGE \`is_subscription\` \`is_subscription\` tinyint NOT NULL COMMENT 'Subscription flag' DEFAULT 0`,
    );
    await queryRunner.query(
      `ALTER TABLE \`order_sales\` CHANGE \`item_id\` \`item_id\` int NULL COMMENT 'Item ID'`,
    );
    await queryRunner.query(
      `ALTER TABLE \`order_sales\` CHANGE \`item_variation_id\` \`item_variation_id\` int NULL COMMENT 'Item variation ID'`,
    );
    await queryRunner.query(
      `ALTER TABLE \`order_sales\` CHANGE \`item_option_value_id\` \`item_option_value_id\` int NULL COMMENT 'Item option value ID'`,
    );
    await queryRunner.query(
      `ALTER TABLE \`order_sales\` CHANGE \`sale_type_id\` \`sale_type_id\` int NOT NULL COMMENT 'Sale type ID' DEFAULT '999'`,
    );
    await queryRunner.query(
      `ALTER TABLE \`order_sales\` CHANGE \`is_enabled\` \`is_enabled\` tinyint NOT NULL COMMENT 'Active flag (logical deletion handled separately)' DEFAULT 1`,
    );
    await queryRunner.query(
      `ALTER TABLE \`order_sales\` CHANGE \`deleted_at\` \`deleted_at\` datetime(6) NULL COMMENT 'Logical deletion timestamp'`,
    );
    await queryRunner.query(
      `ALTER TABLE \`order_profits\` DROP FOREIGN KEY \`FK_609bfa8a32444ad8c2ab566cd36\``,
    );
    await queryRunner.query(
      `ALTER TABLE \`order_profits\` DROP FOREIGN KEY \`FK_4fc5bcb9ad3596784bc34052701\``,
    );
    await queryRunner.query(
      `ALTER TABLE \`order_profits\` DROP FOREIGN KEY \`FK_af88585c56c5cbf950c15bcc487\``,
    );
    await queryRunner.query(
      `ALTER TABLE \`order_profits\` DROP FOREIGN KEY \`FK_407ab060f1833971a8bde58ac80\``,
    );
    await queryRunner.query(
      `ALTER TABLE \`order_profits\` CHANGE \`admin_id\` \`admin_id\` int NOT NULL COMMENT 'Admin ID'`,
    );
    await queryRunner.query(
      `ALTER TABLE \`order_profits\` CHANGE \`order_id\` \`order_id\` int NOT NULL COMMENT 'Order ID'`,
    );
    await queryRunner.query(
      `ALTER TABLE \`order_profits\` CHANGE \`agent_id\` \`agent_id\` int NOT NULL COMMENT 'Agent ID'`,
    );
    await queryRunner.query(
      `ALTER TABLE \`order_profits\` CHANGE \`profit_target_level\` \`profit_target_level\` int NOT NULL COMMENT 'Reward target level (Seller: 0 / Superior: 1 / Top: 2)' DEFAULT '0'`,
    );
    await queryRunner.query(
      `ALTER TABLE \`order_profits\` CHANGE \`profit\` \`profit\` int NOT NULL COMMENT 'Profit amount' DEFAULT '0'`,
    );
    await queryRunner.query(
      `ALTER TABLE \`order_profits\` CHANGE \`quantity\` \`quantity\` int NOT NULL COMMENT 'Quantity' DEFAULT '1'`,
    );
    await queryRunner.query(
      `ALTER TABLE \`order_profits\` CHANGE \`item_variation_id\` \`item_variation_id\` int NULL COMMENT 'Item variation ID'`,
    );
    await queryRunner.query(
      `ALTER TABLE \`order_profits\` CHANGE \`is_payment\` \`is_payment\` tinyint NOT NULL COMMENT 'Payment flag (0: Unpaid / 1: Paid)' DEFAULT 0`,
    );
    await queryRunner.query(
      `ALTER TABLE \`order_profits\` CHANGE \`is_enabled\` \`is_enabled\` tinyint NOT NULL COMMENT 'Active flag (logical deletion handled separately)' DEFAULT 1`,
    );
    await queryRunner.query(
      `ALTER TABLE \`order_profits\` CHANGE \`deleted_at\` \`deleted_at\` datetime(6) NULL COMMENT 'Logical deletion timestamp'`,
    );
    await queryRunner.query(
      `ALTER TABLE \`agents\` CHANGE \`is_bonus_setting_enabled\` \`is_bonus_setting_enabled\` tinyint(1) NOT NULL COMMENT 'Bonus setting enabled flag'`,
    );
    await queryRunner.query(
      `ALTER TABLE \`agents\` CHANGE \`is_enabled\` \`is_enabled\` tinyint(1) NOT NULL COMMENT 'Enabled flag / logical deletion is separate' DEFAULT 1`,
    );
    await queryRunner.query(
      `ALTER TABLE \`order_payments\` DROP FOREIGN KEY \`FK_eb4674942b239a97b8a62698c7b\``,
    );
    await queryRunner.query(
      `ALTER TABLE \`order_payments\` DROP FOREIGN KEY \`FK_5d2ebca202f9d9370a001a571ba\``,
    );
    await queryRunner.query(
      `ALTER TABLE \`order_payments\` CHANGE \`admin_id\` \`admin_id\` int NOT NULL COMMENT 'Admin ID'`,
    );
    await queryRunner.query(
      `ALTER TABLE \`order_payments\` CHANGE \`order_id\` \`order_id\` int NOT NULL COMMENT 'Order ID'`,
    );
    await queryRunner.query(
      `ALTER TABLE \`order_payments\` CHANGE \`stripe_session_id\` \`stripe_session_id\` varchar(255) NULL COMMENT 'Stripe Session ID'`,
    );
    await queryRunner.query(
      `ALTER TABLE \`order_payments\` CHANGE \`stripe_payment_intent_id\` \`stripe_payment_intent_id\` varchar(255) NULL COMMENT 'Stripe Payment Intent ID'`,
    );
    await queryRunner.query(
      `ALTER TABLE \`order_payments\` CHANGE \`stripe_customer_id\` \`stripe_customer_id\` varchar(255) NULL COMMENT 'Stripe Customer ID'`,
    );
    await queryRunner.query(
      `ALTER TABLE \`order_payments\` CHANGE \`stripe_invoice_id\` \`stripe_invoice_id\` varchar(255) NULL COMMENT 'Stripe Invoice ID'`,
    );
    await queryRunner.query(
      `ALTER TABLE \`order_payments\` CHANGE \`stripe_charge_id\` \`stripe_charge_id\` varchar(255) NULL COMMENT 'Stripe Charge ID'`,
    );
    await queryRunner.query(
      `ALTER TABLE \`order_payments\` CHANGE \`stripe_subscription_id\` \`stripe_subscription_id\` varchar(255) NULL COMMENT 'Stripe Subscription ID'`,
    );
    await queryRunner.query(
      `ALTER TABLE \`order_payments\` CHANGE \`amount\` \`amount\` int NOT NULL COMMENT 'Payment amount'`,
    );
    await queryRunner.query(
      `ALTER TABLE \`order_payments\` CHANGE \`paid_at\` \`paid_at\` datetime NULL COMMENT 'Payment completion date and time'`,
    );
    await queryRunner.query(
      `ALTER TABLE \`order_payments\` CHANGE \`fail_reason\` \`fail_reason\` text NULL COMMENT 'Failure reason'`,
    );
    await queryRunner.query(
      `ALTER TABLE \`order_payments\` CHANGE \`is_enabled\` \`is_enabled\` tinyint NOT NULL COMMENT 'Active flag (logical deletion handled separately)' DEFAULT 1`,
    );
    await queryRunner.query(
      `ALTER TABLE \`order_payments\` CHANGE \`deleted_at\` \`deleted_at\` datetime(6) NULL COMMENT 'Logical deletion timestamp'`,
    );
    await queryRunner.query(
      `ALTER TABLE \`orders\` DROP FOREIGN KEY \`FK_8cf1e1235585a9ad6d5348d8ab3\``,
    );
    await queryRunner.query(
      `ALTER TABLE \`orders\` DROP FOREIGN KEY \`FK_17b6562854ceef44e11bbb5f224\``,
    );
    await queryRunner.query(
      `ALTER TABLE \`orders\` DROP FOREIGN KEY \`FK_6bd618fd6d47db4935f5140b510\``,
    );
    await queryRunner.query(
      `ALTER TABLE \`orders\` DROP FOREIGN KEY \`FK_a922b820eeef29ac1c6800e826a\``,
    );
    await queryRunner.query(
      `ALTER TABLE \`orders\` DROP FOREIGN KEY \`FK_cec51276d127c44da30cd333a73\``,
    );
    await queryRunner.query(
      `ALTER TABLE \`orders\` DROP FOREIGN KEY \`FK_f94f2f59fd8a736781ce5c2159c\``,
    );
    await queryRunner.query(
      `ALTER TABLE \`orders\` CHANGE \`admin_id\` \`admin_id\` int NOT NULL COMMENT 'Admin ID'`,
    );
    await queryRunner.query(
      `ALTER TABLE \`orders\` CHANGE \`page_id\` \`page_id\` int NULL COMMENT 'Source page ID'`,
    );
    await queryRunner.query(
      `ALTER TABLE \`orders\` CHANGE \`subscription_parent_order_id\` \`subscription_parent_order_id\` int NULL COMMENT 'Subscription parent order ID'`,
    );
    await queryRunner.query(
      `ALTER TABLE \`orders\` CHANGE \`user_id\` \`user_id\` int NOT NULL COMMENT 'User ID'`,
    );
    await queryRunner.query(
      `ALTER TABLE \`orders\` CHANGE \`name\` \`name\` varchar(255) NULL COMMENT 'Project name'`,
    );
    await queryRunner.query(
      `ALTER TABLE \`orders\` CHANGE \`member_id\` \`member_id\` int NULL COMMENT 'Assignee ID'`,
    );
    await queryRunner.query(
      `ALTER TABLE \`orders\` CHANGE \`agent_id\` \`agent_id\` int NULL COMMENT 'Sales agent ID'`,
    );
    await queryRunner.query(
      `ALTER TABLE \`orders\` CHANGE \`status_type_id\` \`status_type_id\` int NOT NULL COMMENT 'Order status'`,
    );
    await queryRunner.query(
      `ALTER TABLE \`orders\` CHANGE \`order_user_company_name\` \`order_user_company_name\` varchar(255) NULL COMMENT 'Buyer company name'`,
    );
    await queryRunner.query(
      `ALTER TABLE \`orders\` CHANGE \`order_user_name\` \`order_user_name\` varchar(255) NULL COMMENT 'Buyer name'`,
    );
    await queryRunner.query(
      `ALTER TABLE \`orders\` CHANGE \`order_user_name_kana\` \`order_user_name_kana\` varchar(255) NULL COMMENT 'Buyer name (Kana)'`,
    );
    await queryRunner.query(
      `ALTER TABLE \`orders\` CHANGE \`order_user_post_code\` \`order_user_post_code\` varchar(255) NULL COMMENT 'Buyer postal code'`,
    );
    await queryRunner.query(
      `ALTER TABLE \`orders\` CHANGE \`order_user_pref_type_id\` \`order_user_pref_type_id\` bigint NULL COMMENT 'Buyer prefecture'`,
    );
    await queryRunner.query(
      `ALTER TABLE \`orders\` CHANGE \`order_user_address\` \`order_user_address\` varchar(255) NULL COMMENT 'Buyer address'`,
    );
    await queryRunner.query(
      `ALTER TABLE \`orders\` CHANGE \`order_user_tel\` \`order_user_tel\` varchar(255) NULL COMMENT 'Buyer phone number'`,
    );
    await queryRunner.query(
      `ALTER TABLE \`orders\` CHANGE \`order_user_email\` \`order_user_email\` varchar(255) NULL COMMENT 'Buyer email address'`,
    );
    await queryRunner.query(
      `ALTER TABLE \`orders\` CHANGE \`order_user_date_of_birth\` \`order_user_date_of_birth\` date NULL COMMENT 'Buyer date of birth'`,
    );
    await queryRunner.query(
      `ALTER TABLE \`orders\` CHANGE \`introducer_name\` \`introducer_name\` varchar(255) NULL COMMENT 'Referrer name'`,
    );
    await queryRunner.query(
      `ALTER TABLE \`orders\` CHANGE \`memo\` \`memo\` text NULL COMMENT 'Memo'`,
    );
    await queryRunner.query(
      `ALTER TABLE \`orders\` CHANGE \`payment_price\` \`payment_price\` int NULL COMMENT 'Payment amount'`,
    );
    await queryRunner.query(
      `ALTER TABLE \`orders\` CHANGE \`payment_at\` \`payment_at\` datetime NULL COMMENT 'Payment date and time'`,
    );
    await queryRunner.query(
      `ALTER TABLE \`orders\` CHANGE \`payment_method_type_id\` \`payment_method_type_id\` int NOT NULL COMMENT 'Payment method'`,
    );
    await queryRunner.query(
      `ALTER TABLE \`orders\` CHANGE \`tracking_number\` \`tracking_number\` varchar(255) NULL COMMENT 'Shipment tracking number'`,
    );
    await queryRunner.query(
      `ALTER TABLE \`orders\` CHANGE \`delivery_date\` \`delivery_date\` varchar(255) NULL COMMENT 'Scheduled delivery date'`,
    );
    await queryRunner.query(
      `ALTER TABLE \`orders\` CHANGE \`hope_contact_date\` \`hope_contact_date\` varchar(255) NULL COMMENT 'Preferred contact date and time'`,
    );
    await queryRunner.query(
      `ALTER TABLE \`orders\` CHANGE \`applicant_contact_name\` \`applicant_contact_name\` varchar(255) NULL COMMENT 'Applicant contact person name'`,
    );
    await queryRunner.query(
      `ALTER TABLE \`orders\` CHANGE \`content\` \`content\` text NULL COMMENT 'Inquiry content'`,
    );
    await queryRunner.query(
      `ALTER TABLE \`orders\` CHANGE \`is_enabled\` \`is_enabled\` tinyint NOT NULL COMMENT 'Active flag (logical deletion handled separately)' DEFAULT 1`,
    );
    await queryRunner.query(
      `ALTER TABLE \`orders\` CHANGE \`deleted_at\` \`deleted_at\` datetime(6) NULL COMMENT 'Logical deletion'`,
    );
    await queryRunner.query(
      `ALTER TABLE \`order_stripe_logs\` DROP FOREIGN KEY \`FK_756fd631c1667e4c6a9550333b3\``,
    );
    await queryRunner.query(
      `ALTER TABLE \`order_stripe_logs\` DROP FOREIGN KEY \`FK_b0f151904f976854a5eb3498095\``,
    );
    await queryRunner.query(
      `ALTER TABLE \`order_stripe_logs\` CHANGE \`admin_id\` \`admin_id\` int NOT NULL COMMENT 'Admin ID'`,
    );
    await queryRunner.query(
      `ALTER TABLE \`order_stripe_logs\` CHANGE \`order_id\` \`order_id\` int NOT NULL COMMENT 'Order ID'`,
    );
    await queryRunner.query(
      `ALTER TABLE \`order_stripe_logs\` CHANGE \`created_type_id\` \`created_type_id\` int NOT NULL COMMENT 'Creation status'`,
    );
    await queryRunner.query(
      `ALTER TABLE \`order_stripe_logs\` CHANGE \`title\` \`title\` varchar(255) NULL COMMENT 'Title'`,
    );
    await queryRunner.query(
      `ALTER TABLE \`order_stripe_logs\` CHANGE \`body\` \`body\` mediumtext NULL COMMENT 'Body'`,
    );
    await queryRunner.query(
      `ALTER TABLE \`order_stripe_logs\` CHANGE \`is_enabled\` \`is_enabled\` tinyint NOT NULL COMMENT 'Active flag (logical deletion handled separately)' DEFAULT 1`,
    );
    await queryRunner.query(
      `ALTER TABLE \`order_stripe_logs\` CHANGE \`deleted_at\` \`deleted_at\` datetime(6) NULL COMMENT 'Logical deletion timestamp'`,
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
      `ALTER TABLE \`order_item_variation_item_option_values\` ADD CONSTRAINT \`FK_87a664183ce122bd31b5cc8332c\` FOREIGN KEY (\`admin_id\`) REFERENCES \`admins\`(\`id\`) ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE \`order_item_variation_item_option_values\` ADD CONSTRAINT \`FK_f807f3e5bd2a73a6d59ed54ba3e\` FOREIGN KEY (\`order_item_variation_id\`) REFERENCES \`order_item_variations\`(\`id\`) ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE \`order_item_variation_item_option_values\` ADD CONSTRAINT \`FK_f8286079958e1048663d90f1aaf\` FOREIGN KEY (\`item_option_value_id\`) REFERENCES \`item_option_values\`(\`id\`) ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE \`order_sales\` ADD CONSTRAINT \`FK_3e4f0965ef34663ab2f8f8efb8e\` FOREIGN KEY (\`admin_id\`) REFERENCES \`admins\`(\`id\`) ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE \`order_sales\` ADD CONSTRAINT \`FK_bbb8fe6b4ee30bda1d9db3dfa53\` FOREIGN KEY (\`order_id\`) REFERENCES \`orders\`(\`id\`) ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE \`order_sales\` ADD CONSTRAINT \`FK_2fb868e18eb4706226c3cbfcf0a\` FOREIGN KEY (\`item_id\`) REFERENCES \`items\`(\`id\`) ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE \`order_sales\` ADD CONSTRAINT \`FK_13d6ec9458cb41f474991e543f8\` FOREIGN KEY (\`item_variation_id\`) REFERENCES \`item_variations\`(\`id\`) ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE \`order_sales\` ADD CONSTRAINT \`FK_bbab19bf7dacd2404501a123c06\` FOREIGN KEY (\`item_option_value_id\`) REFERENCES \`item_option_values\`(\`id\`) ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE \`order_profits\` ADD CONSTRAINT \`FK_609bfa8a32444ad8c2ab566cd36\` FOREIGN KEY (\`admin_id\`) REFERENCES \`admins\`(\`id\`) ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE \`order_profits\` ADD CONSTRAINT \`FK_4fc5bcb9ad3596784bc34052701\` FOREIGN KEY (\`order_id\`) REFERENCES \`orders\`(\`id\`) ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE \`order_profits\` ADD CONSTRAINT \`FK_af88585c56c5cbf950c15bcc487\` FOREIGN KEY (\`agent_id\`) REFERENCES \`agents\`(\`id\`) ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE \`order_profits\` ADD CONSTRAINT \`FK_407ab060f1833971a8bde58ac80\` FOREIGN KEY (\`item_variation_id\`) REFERENCES \`item_variations\`(\`id\`) ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE \`order_payments\` ADD CONSTRAINT \`FK_eb4674942b239a97b8a62698c7b\` FOREIGN KEY (\`admin_id\`) REFERENCES \`admins\`(\`id\`) ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE \`order_payments\` ADD CONSTRAINT \`FK_5d2ebca202f9d9370a001a571ba\` FOREIGN KEY (\`order_id\`) REFERENCES \`orders\`(\`id\`) ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE \`orders\` ADD CONSTRAINT \`FK_8cf1e1235585a9ad6d5348d8ab3\` FOREIGN KEY (\`admin_id\`) REFERENCES \`admins\`(\`id\`) ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE \`orders\` ADD CONSTRAINT \`FK_17b6562854ceef44e11bbb5f224\` FOREIGN KEY (\`page_id\`) REFERENCES \`pages\`(\`id\`) ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE \`orders\` ADD CONSTRAINT \`FK_6bd618fd6d47db4935f5140b510\` FOREIGN KEY (\`subscription_parent_order_id\`) REFERENCES \`orders\`(\`id\`) ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE \`orders\` ADD CONSTRAINT \`FK_a922b820eeef29ac1c6800e826a\` FOREIGN KEY (\`user_id\`) REFERENCES \`users\`(\`id\`) ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE \`orders\` ADD CONSTRAINT \`FK_cec51276d127c44da30cd333a73\` FOREIGN KEY (\`member_id\`) REFERENCES \`members\`(\`id\`) ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE \`orders\` ADD CONSTRAINT \`FK_f94f2f59fd8a736781ce5c2159c\` FOREIGN KEY (\`agent_id\`) REFERENCES \`agents\`(\`id\`) ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE \`order_stripe_logs\` ADD CONSTRAINT \`FK_756fd631c1667e4c6a9550333b3\` FOREIGN KEY (\`admin_id\`) REFERENCES \`admins\`(\`id\`) ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE \`order_stripe_logs\` ADD CONSTRAINT \`FK_b0f151904f976854a5eb3498095\` FOREIGN KEY (\`order_id\`) REFERENCES \`orders\`(\`id\`) ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE \`order_stripe_logs\` DROP FOREIGN KEY \`FK_b0f151904f976854a5eb3498095\``,
    );
    await queryRunner.query(
      `ALTER TABLE \`order_stripe_logs\` DROP FOREIGN KEY \`FK_756fd631c1667e4c6a9550333b3\``,
    );
    await queryRunner.query(
      `ALTER TABLE \`orders\` DROP FOREIGN KEY \`FK_f94f2f59fd8a736781ce5c2159c\``,
    );
    await queryRunner.query(
      `ALTER TABLE \`orders\` DROP FOREIGN KEY \`FK_cec51276d127c44da30cd333a73\``,
    );
    await queryRunner.query(
      `ALTER TABLE \`orders\` DROP FOREIGN KEY \`FK_a922b820eeef29ac1c6800e826a\``,
    );
    await queryRunner.query(
      `ALTER TABLE \`orders\` DROP FOREIGN KEY \`FK_6bd618fd6d47db4935f5140b510\``,
    );
    await queryRunner.query(
      `ALTER TABLE \`orders\` DROP FOREIGN KEY \`FK_17b6562854ceef44e11bbb5f224\``,
    );
    await queryRunner.query(
      `ALTER TABLE \`orders\` DROP FOREIGN KEY \`FK_8cf1e1235585a9ad6d5348d8ab3\``,
    );
    await queryRunner.query(
      `ALTER TABLE \`order_payments\` DROP FOREIGN KEY \`FK_5d2ebca202f9d9370a001a571ba\``,
    );
    await queryRunner.query(
      `ALTER TABLE \`order_payments\` DROP FOREIGN KEY \`FK_eb4674942b239a97b8a62698c7b\``,
    );
    await queryRunner.query(
      `ALTER TABLE \`order_profits\` DROP FOREIGN KEY \`FK_407ab060f1833971a8bde58ac80\``,
    );
    await queryRunner.query(
      `ALTER TABLE \`order_profits\` DROP FOREIGN KEY \`FK_af88585c56c5cbf950c15bcc487\``,
    );
    await queryRunner.query(
      `ALTER TABLE \`order_profits\` DROP FOREIGN KEY \`FK_4fc5bcb9ad3596784bc34052701\``,
    );
    await queryRunner.query(
      `ALTER TABLE \`order_profits\` DROP FOREIGN KEY \`FK_609bfa8a32444ad8c2ab566cd36\``,
    );
    await queryRunner.query(
      `ALTER TABLE \`order_sales\` DROP FOREIGN KEY \`FK_bbab19bf7dacd2404501a123c06\``,
    );
    await queryRunner.query(
      `ALTER TABLE \`order_sales\` DROP FOREIGN KEY \`FK_13d6ec9458cb41f474991e543f8\``,
    );
    await queryRunner.query(
      `ALTER TABLE \`order_sales\` DROP FOREIGN KEY \`FK_2fb868e18eb4706226c3cbfcf0a\``,
    );
    await queryRunner.query(
      `ALTER TABLE \`order_sales\` DROP FOREIGN KEY \`FK_bbb8fe6b4ee30bda1d9db3dfa53\``,
    );
    await queryRunner.query(
      `ALTER TABLE \`order_sales\` DROP FOREIGN KEY \`FK_3e4f0965ef34663ab2f8f8efb8e\``,
    );
    await queryRunner.query(
      `ALTER TABLE \`order_item_variation_item_option_values\` DROP FOREIGN KEY \`FK_f8286079958e1048663d90f1aaf\``,
    );
    await queryRunner.query(
      `ALTER TABLE \`order_item_variation_item_option_values\` DROP FOREIGN KEY \`FK_f807f3e5bd2a73a6d59ed54ba3e\``,
    );
    await queryRunner.query(
      `ALTER TABLE \`order_item_variation_item_option_values\` DROP FOREIGN KEY \`FK_87a664183ce122bd31b5cc8332c\``,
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
      `ALTER TABLE \`user_mails\` CHANGE \`is_enabled\` \`is_enabled\` tinyint NOT NULL COMMENT 'Enabled flag / logical deletion is separate' DEFAULT '1'`,
    );
    await queryRunner.query(
      `ALTER TABLE \`user_mails\` CHANGE \`is_completed\` \`is_completed\` tinyint NOT NULL COMMENT 'Completed send flag' DEFAULT '0'`,
    );
    await queryRunner.query(
      `ALTER TABLE \`user_mails\` CHANGE \`is_can_send\` \`is_can_send\` tinyint NOT NULL COMMENT 'Can send flag' DEFAULT '0'`,
    );
    await queryRunner.query(
      `ALTER TABLE \`order_stripe_logs\` CHANGE \`deleted_at\` \`deleted_at\` datetime(6) NULL COMMENT '論理削除日時'`,
    );
    await queryRunner.query(
      `ALTER TABLE \`order_stripe_logs\` CHANGE \`is_enabled\` \`is_enabled\` tinyint NOT NULL COMMENT '有効フラグ/論理削除は別' DEFAULT '1'`,
    );
    await queryRunner.query(
      `ALTER TABLE \`order_stripe_logs\` CHANGE \`body\` \`body\` mediumtext NULL COMMENT 'ボディ'`,
    );
    await queryRunner.query(
      `ALTER TABLE \`order_stripe_logs\` CHANGE \`title\` \`title\` varchar(255) NULL COMMENT 'タイトル'`,
    );
    await queryRunner.query(
      `ALTER TABLE \`order_stripe_logs\` CHANGE \`created_type_id\` \`created_type_id\` int NOT NULL COMMENT '作成ステータス'`,
    );
    await queryRunner.query(
      `ALTER TABLE \`order_stripe_logs\` CHANGE \`order_id\` \`order_id\` int NOT NULL COMMENT '注文ID'`,
    );
    await queryRunner.query(
      `ALTER TABLE \`order_stripe_logs\` CHANGE \`admin_id\` \`admin_id\` int NOT NULL COMMENT '管理者ID'`,
    );
    await queryRunner.query(
      `ALTER TABLE \`order_stripe_logs\` ADD CONSTRAINT \`FK_b0f151904f976854a5eb3498095\` FOREIGN KEY (\`order_id\`) REFERENCES \`orders\`(\`id\`) ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE \`order_stripe_logs\` ADD CONSTRAINT \`FK_756fd631c1667e4c6a9550333b3\` FOREIGN KEY (\`admin_id\`) REFERENCES \`admins\`(\`id\`) ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE \`orders\` CHANGE \`deleted_at\` \`deleted_at\` datetime(6) NULL COMMENT '論理削除'`,
    );
    await queryRunner.query(
      `ALTER TABLE \`orders\` CHANGE \`is_enabled\` \`is_enabled\` tinyint NOT NULL COMMENT '有効フラグ/論理削除は別' DEFAULT '1'`,
    );
    await queryRunner.query(
      `ALTER TABLE \`orders\` CHANGE \`content\` \`content\` text NULL COMMENT 'お問い合わせ内容'`,
    );
    await queryRunner.query(
      `ALTER TABLE \`orders\` CHANGE \`applicant_contact_name\` \`applicant_contact_name\` varchar(255) NULL COMMENT '申込者担当者名'`,
    );
    await queryRunner.query(
      `ALTER TABLE \`orders\` CHANGE \`hope_contact_date\` \`hope_contact_date\` varchar(255) NULL COMMENT '希望連絡日時'`,
    );
    await queryRunner.query(
      `ALTER TABLE \`orders\` CHANGE \`delivery_date\` \`delivery_date\` varchar(255) NULL COMMENT '配送予定日'`,
    );
    await queryRunner.query(
      `ALTER TABLE \`orders\` CHANGE \`tracking_number\` \`tracking_number\` varchar(255) NULL COMMENT '配送伝票番号'`,
    );
    await queryRunner.query(
      `ALTER TABLE \`orders\` CHANGE \`payment_method_type_id\` \`payment_method_type_id\` int NOT NULL COMMENT '支払方法'`,
    );
    await queryRunner.query(
      `ALTER TABLE \`orders\` CHANGE \`payment_at\` \`payment_at\` datetime NULL COMMENT '支払日時'`,
    );
    await queryRunner.query(
      `ALTER TABLE \`orders\` CHANGE \`payment_price\` \`payment_price\` int NULL COMMENT '支払金額'`,
    );
    await queryRunner.query(
      `ALTER TABLE \`orders\` CHANGE \`memo\` \`memo\` text NULL COMMENT 'メモ'`,
    );
    await queryRunner.query(
      `ALTER TABLE \`orders\` CHANGE \`introducer_name\` \`introducer_name\` varchar(255) NULL COMMENT '注文者紹介者名'`,
    );
    await queryRunner.query(
      `ALTER TABLE \`orders\` CHANGE \`order_user_date_of_birth\` \`order_user_date_of_birth\` date NULL COMMENT '注文者生年月日'`,
    );
    await queryRunner.query(
      `ALTER TABLE \`orders\` CHANGE \`order_user_email\` \`order_user_email\` varchar(255) NULL COMMENT '注文者メールアドレス'`,
    );
    await queryRunner.query(
      `ALTER TABLE \`orders\` CHANGE \`order_user_tel\` \`order_user_tel\` varchar(255) NULL COMMENT '注文者電話番号'`,
    );
    await queryRunner.query(
      `ALTER TABLE \`orders\` CHANGE \`order_user_address\` \`order_user_address\` varchar(255) NULL COMMENT '注文者住所'`,
    );
    await queryRunner.query(
      `ALTER TABLE \`orders\` CHANGE \`order_user_pref_type_id\` \`order_user_pref_type_id\` bigint NULL COMMENT '注文者都道府県'`,
    );
    await queryRunner.query(
      `ALTER TABLE \`orders\` CHANGE \`order_user_post_code\` \`order_user_post_code\` varchar(255) NULL COMMENT '注文者郵便番号'`,
    );
    await queryRunner.query(
      `ALTER TABLE \`orders\` CHANGE \`order_user_name_kana\` \`order_user_name_kana\` varchar(255) NULL COMMENT '注文者名前カナ'`,
    );
    await queryRunner.query(
      `ALTER TABLE \`orders\` CHANGE \`order_user_name\` \`order_user_name\` varchar(255) NULL COMMENT '注文者名前'`,
    );
    await queryRunner.query(
      `ALTER TABLE \`orders\` CHANGE \`order_user_company_name\` \`order_user_company_name\` varchar(255) NULL COMMENT '注文者会社名'`,
    );
    await queryRunner.query(
      `ALTER TABLE \`orders\` CHANGE \`status_type_id\` \`status_type_id\` int NOT NULL COMMENT '注文ステータス'`,
    );
    await queryRunner.query(
      `ALTER TABLE \`orders\` CHANGE \`agent_id\` \`agent_id\` int NULL COMMENT '販売代理店ID'`,
    );
    await queryRunner.query(
      `ALTER TABLE \`orders\` CHANGE \`member_id\` \`member_id\` int NULL COMMENT '担当者ID'`,
    );
    await queryRunner.query(
      `ALTER TABLE \`orders\` CHANGE \`name\` \`name\` varchar(255) NULL COMMENT '案件名'`,
    );
    await queryRunner.query(
      `ALTER TABLE \`orders\` CHANGE \`user_id\` \`user_id\` int NOT NULL COMMENT 'ユーザーID'`,
    );
    await queryRunner.query(
      `ALTER TABLE \`orders\` CHANGE \`subscription_parent_order_id\` \`subscription_parent_order_id\` int NULL COMMENT 'サブスクリプション親注文ID'`,
    );
    await queryRunner.query(
      `ALTER TABLE \`orders\` CHANGE \`page_id\` \`page_id\` int NULL COMMENT '購入元ページID'`,
    );
    await queryRunner.query(
      `ALTER TABLE \`orders\` CHANGE \`admin_id\` \`admin_id\` int NOT NULL COMMENT '管理者ID'`,
    );
    await queryRunner.query(
      `ALTER TABLE \`orders\` ADD CONSTRAINT \`FK_f94f2f59fd8a736781ce5c2159c\` FOREIGN KEY (\`agent_id\`) REFERENCES \`agents\`(\`id\`) ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE \`orders\` ADD CONSTRAINT \`FK_cec51276d127c44da30cd333a73\` FOREIGN KEY (\`member_id\`) REFERENCES \`members\`(\`id\`) ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE \`orders\` ADD CONSTRAINT \`FK_a922b820eeef29ac1c6800e826a\` FOREIGN KEY (\`user_id\`) REFERENCES \`users\`(\`id\`) ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE \`orders\` ADD CONSTRAINT \`FK_6bd618fd6d47db4935f5140b510\` FOREIGN KEY (\`subscription_parent_order_id\`) REFERENCES \`orders\`(\`id\`) ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE \`orders\` ADD CONSTRAINT \`FK_17b6562854ceef44e11bbb5f224\` FOREIGN KEY (\`page_id\`) REFERENCES \`pages\`(\`id\`) ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE \`orders\` ADD CONSTRAINT \`FK_8cf1e1235585a9ad6d5348d8ab3\` FOREIGN KEY (\`admin_id\`) REFERENCES \`admins\`(\`id\`) ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE \`order_payments\` CHANGE \`deleted_at\` \`deleted_at\` datetime(6) NULL COMMENT '論理削除日時'`,
    );
    await queryRunner.query(
      `ALTER TABLE \`order_payments\` CHANGE \`is_enabled\` \`is_enabled\` tinyint NOT NULL COMMENT '有効フラグ/論理削除は別' DEFAULT '1'`,
    );
    await queryRunner.query(
      `ALTER TABLE \`order_payments\` CHANGE \`fail_reason\` \`fail_reason\` text NULL COMMENT '失敗理由'`,
    );
    await queryRunner.query(
      `ALTER TABLE \`order_payments\` CHANGE \`paid_at\` \`paid_at\` datetime NULL COMMENT '支払完了日時'`,
    );
    await queryRunner.query(
      `ALTER TABLE \`order_payments\` CHANGE \`amount\` \`amount\` int NOT NULL COMMENT '支払金額'`,
    );
    await queryRunner.query(
      `ALTER TABLE \`order_payments\` CHANGE \`stripe_subscription_id\` \`stripe_subscription_id\` varchar(255) NULL COMMENT 'StripeサブスクID'`,
    );
    await queryRunner.query(
      `ALTER TABLE \`order_payments\` CHANGE \`stripe_charge_id\` \`stripe_charge_id\` varchar(255) NULL COMMENT 'Stripe決済ID'`,
    );
    await queryRunner.query(
      `ALTER TABLE \`order_payments\` CHANGE \`stripe_invoice_id\` \`stripe_invoice_id\` varchar(255) NULL COMMENT 'Stripe請求書ID'`,
    );
    await queryRunner.query(
      `ALTER TABLE \`order_payments\` CHANGE \`stripe_customer_id\` \`stripe_customer_id\` varchar(255) NULL COMMENT 'Stripe顧客ID'`,
    );
    await queryRunner.query(
      `ALTER TABLE \`order_payments\` CHANGE \`stripe_payment_intent_id\` \`stripe_payment_intent_id\` varchar(255) NULL COMMENT 'Stripe支払いIntent ID'`,
    );
    await queryRunner.query(
      `ALTER TABLE \`order_payments\` CHANGE \`stripe_session_id\` \`stripe_session_id\` varchar(255) NULL COMMENT 'StripeセッションID'`,
    );
    await queryRunner.query(
      `ALTER TABLE \`order_payments\` CHANGE \`order_id\` \`order_id\` int NOT NULL COMMENT '注文ID'`,
    );
    await queryRunner.query(
      `ALTER TABLE \`order_payments\` CHANGE \`admin_id\` \`admin_id\` int NOT NULL COMMENT '管理者ID'`,
    );
    await queryRunner.query(
      `ALTER TABLE \`order_payments\` ADD CONSTRAINT \`FK_5d2ebca202f9d9370a001a571ba\` FOREIGN KEY (\`order_id\`) REFERENCES \`orders\`(\`id\`) ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE \`order_payments\` ADD CONSTRAINT \`FK_eb4674942b239a97b8a62698c7b\` FOREIGN KEY (\`admin_id\`) REFERENCES \`admins\`(\`id\`) ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE \`agents\` CHANGE \`is_enabled\` \`is_enabled\` tinyint NOT NULL COMMENT 'Enabled flag / logical deletion is separate' DEFAULT '1'`,
    );
    await queryRunner.query(
      `ALTER TABLE \`agents\` CHANGE \`is_bonus_setting_enabled\` \`is_bonus_setting_enabled\` tinyint NOT NULL COMMENT 'Bonus setting enabled flag'`,
    );
    await queryRunner.query(
      `ALTER TABLE \`order_profits\` CHANGE \`deleted_at\` \`deleted_at\` datetime(6) NULL COMMENT '論理削除日時'`,
    );
    await queryRunner.query(
      `ALTER TABLE \`order_profits\` CHANGE \`is_enabled\` \`is_enabled\` tinyint NOT NULL COMMENT '有効フラグ/論理削除は別' DEFAULT '1'`,
    );
    await queryRunner.query(
      `ALTER TABLE \`order_profits\` CHANGE \`is_payment\` \`is_payment\` tinyint NOT NULL COMMENT '支払いフラグ（0: 未支払い / 1: 支払い済み）' DEFAULT '0'`,
    );
    await queryRunner.query(
      `ALTER TABLE \`order_profits\` CHANGE \`item_variation_id\` \`item_variation_id\` int NULL COMMENT 'バリエーションID'`,
    );
    await queryRunner.query(
      `ALTER TABLE \`order_profits\` CHANGE \`quantity\` \`quantity\` int NOT NULL COMMENT '数量' DEFAULT '1'`,
    );
    await queryRunner.query(
      `ALTER TABLE \`order_profits\` CHANGE \`profit\` \`profit\` int NOT NULL COMMENT '利益金額' DEFAULT '0'`,
    );
    await queryRunner.query(
      `ALTER TABLE \`order_profits\` CHANGE \`profit_target_level\` \`profit_target_level\` int NOT NULL COMMENT '報酬対象レベル（販売者: 0 / 上位: 1 / 最上位: 2）' DEFAULT '0'`,
    );
    await queryRunner.query(
      `ALTER TABLE \`order_profits\` CHANGE \`agent_id\` \`agent_id\` int NOT NULL COMMENT '代理店ID'`,
    );
    await queryRunner.query(
      `ALTER TABLE \`order_profits\` CHANGE \`order_id\` \`order_id\` int NOT NULL COMMENT '注文ID'`,
    );
    await queryRunner.query(
      `ALTER TABLE \`order_profits\` CHANGE \`admin_id\` \`admin_id\` int NOT NULL COMMENT '管理者ID'`,
    );
    await queryRunner.query(
      `ALTER TABLE \`order_profits\` ADD CONSTRAINT \`FK_407ab060f1833971a8bde58ac80\` FOREIGN KEY (\`item_variation_id\`) REFERENCES \`item_variations\`(\`id\`) ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE \`order_profits\` ADD CONSTRAINT \`FK_af88585c56c5cbf950c15bcc487\` FOREIGN KEY (\`agent_id\`) REFERENCES \`agents\`(\`id\`) ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE \`order_profits\` ADD CONSTRAINT \`FK_4fc5bcb9ad3596784bc34052701\` FOREIGN KEY (\`order_id\`) REFERENCES \`orders\`(\`id\`) ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE \`order_profits\` ADD CONSTRAINT \`FK_609bfa8a32444ad8c2ab566cd36\` FOREIGN KEY (\`admin_id\`) REFERENCES \`admins\`(\`id\`) ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE \`order_sales\` CHANGE \`deleted_at\` \`deleted_at\` datetime(6) NULL COMMENT '論理削除日時'`,
    );
    await queryRunner.query(
      `ALTER TABLE \`order_sales\` CHANGE \`is_enabled\` \`is_enabled\` tinyint NOT NULL COMMENT '有効フラグ/論理削除は別' DEFAULT '1'`,
    );
    await queryRunner.query(
      `ALTER TABLE \`order_sales\` CHANGE \`sale_type_id\` \`sale_type_id\` int NOT NULL COMMENT '売上タイプID' DEFAULT '999'`,
    );
    await queryRunner.query(
      `ALTER TABLE \`order_sales\` CHANGE \`item_option_value_id\` \`item_option_value_id\` int NULL COMMENT 'アイテムオプション値ID'`,
    );
    await queryRunner.query(
      `ALTER TABLE \`order_sales\` CHANGE \`item_variation_id\` \`item_variation_id\` int NULL COMMENT 'アイテムバリエーションID'`,
    );
    await queryRunner.query(
      `ALTER TABLE \`order_sales\` CHANGE \`item_id\` \`item_id\` int NULL COMMENT 'アイテムID'`,
    );
    await queryRunner.query(
      `ALTER TABLE \`order_sales\` CHANGE \`is_subscription\` \`is_subscription\` tinyint NOT NULL COMMENT 'サブスクリプションフラグ' DEFAULT '0'`,
    );
    await queryRunner.query(
      `ALTER TABLE \`order_sales\` CHANGE \`quantity\` \`quantity\` int NOT NULL COMMENT '数量' DEFAULT '1'`,
    );
    await queryRunner.query(
      `ALTER TABLE \`order_sales\` CHANGE \`price\` \`price\` int NOT NULL COMMENT '金額' DEFAULT '0'`,
    );
    await queryRunner.query(
      `ALTER TABLE \`order_sales\` CHANGE \`name\` \`name\` varchar(255) NOT NULL COMMENT '売上名称'`,
    );
    await queryRunner.query(
      `ALTER TABLE \`order_sales\` CHANGE \`order_id\` \`order_id\` int NOT NULL COMMENT '注文ID'`,
    );
    await queryRunner.query(
      `ALTER TABLE \`order_sales\` CHANGE \`admin_id\` \`admin_id\` int NOT NULL COMMENT '管理者ID'`,
    );
    await queryRunner.query(
      `ALTER TABLE \`order_sales\` ADD CONSTRAINT \`FK_bbab19bf7dacd2404501a123c06\` FOREIGN KEY (\`item_option_value_id\`) REFERENCES \`item_option_values\`(\`id\`) ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE \`order_sales\` ADD CONSTRAINT \`FK_13d6ec9458cb41f474991e543f8\` FOREIGN KEY (\`item_variation_id\`) REFERENCES \`item_variations\`(\`id\`) ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE \`order_sales\` ADD CONSTRAINT \`FK_2fb868e18eb4706226c3cbfcf0a\` FOREIGN KEY (\`item_id\`) REFERENCES \`items\`(\`id\`) ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE \`order_sales\` ADD CONSTRAINT \`FK_bbb8fe6b4ee30bda1d9db3dfa53\` FOREIGN KEY (\`order_id\`) REFERENCES \`orders\`(\`id\`) ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE \`order_sales\` ADD CONSTRAINT \`FK_3e4f0965ef34663ab2f8f8efb8e\` FOREIGN KEY (\`admin_id\`) REFERENCES \`admins\`(\`id\`) ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE \`item_labels\` CHANGE \`created_at\` \`created_at\` datetime(6) NOT NULL COMMENT 'Created at' DEFAULT CURRENT_TIMESTAMP(6)`,
    );
    await queryRunner.query(
      `ALTER TABLE \`orders\` ADD \`orderUserMemo\` text NULL COMMENT '注文者メモ'`,
    );
    await queryRunner.query(
      `ALTER TABLE \`orders\` ADD \`order_user_address2\` varchar(255) NULL COMMENT '注文者住所2'`,
    );
    await queryRunner.query(
      `ALTER TABLE \`orders\` ADD \`order_user_address1\` varchar(255) NULL COMMENT '注文者住所1'`,
    );
    await queryRunner.query(
      `ALTER TABLE \`orders\` ADD \`order_user_zip\` varchar(255) NULL COMMENT '注文者郵便番号（別名）'`,
    );
    await queryRunner.query(
      `ALTER TABLE \`orders\` ADD \`order_user_company_position\` varchar(255) NULL COMMENT '注文者会社役職'`,
    );
    await queryRunner.query(
      `ALTER TABLE \`orders\` ADD \`order_user_company_department\` varchar(255) NULL COMMENT '注文者会社部署'`,
    );
    await queryRunner.query(
      `ALTER TABLE \`orders\` ADD \`subscription_id\` int NULL COMMENT 'サブスクリプションID'`,
    );
    await queryRunner.query(
      `ALTER TABLE \`order_item_variations\` ADD \`price\` int NOT NULL COMMENT '価格' DEFAULT '0'`,
    );
    await queryRunner.query(
      `DROP TABLE \`order_item_variation_item_option_values\``,
    );
  }
}
