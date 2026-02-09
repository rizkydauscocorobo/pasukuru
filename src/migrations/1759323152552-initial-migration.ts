import { MigrationInterface, QueryRunner } from 'typeorm';

export class InitialMigration1759323152552 implements MigrationInterface {
  name = 'InitialMigration1759323152552';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `CREATE TABLE \`pages\` (\`id\` int NOT NULL AUTO_INCREMENT COMMENT 'Primary key', \`admin_id\` int NOT NULL COMMENT 'Admin ID', \`title\` varchar(255) NOT NULL COMMENT 'Page title', \`slug\` varchar(255) NULL COMMENT 'Page slug/URL', \`content\` text NULL COMMENT 'Page content', \`metaDescription\` varchar(255) NULL COMMENT 'Meta description', \`is_published\` tinyint NOT NULL COMMENT 'Published status' DEFAULT 0, \`is_enabled\` tinyint NOT NULL COMMENT 'Active flag / logical deletion is separate' DEFAULT 1, \`created_at\` datetime(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6), \`updated_at\` datetime(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6), \`deleted_at\` datetime(6) NULL COMMENT 'Logical deletion', PRIMARY KEY (\`id\`)) ENGINE=InnoDB`,
    );
    await queryRunner.query(
      `CREATE TABLE \`categories\` (\`id\` int NOT NULL AUTO_INCREMENT COMMENT 'Primary key', \`name\` varchar(255) NOT NULL COMMENT 'Category name', \`sort_no\` int NOT NULL COMMENT 'Sort order', \`is_enabled\` tinyint NOT NULL COMMENT 'Active flag' DEFAULT 1, \`admin_id\` int NOT NULL COMMENT 'Admin ID', \`created_at\` datetime(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6), \`updated_at\` datetime(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6), \`deleted_at\` datetime(6) NULL COMMENT 'Logical deletion', PRIMARY KEY (\`id\`)) ENGINE=InnoDB`,
    );
    await queryRunner.query(
      `CREATE TABLE \`item_categories\` (\`id\` int NOT NULL AUTO_INCREMENT, \`admin_id\` int NOT NULL COMMENT '管理者ID', \`item_id\` int NOT NULL COMMENT '商品ID', \`category_id\` int NOT NULL COMMENT 'カテゴリーID', \`is_enabled\` tinyint NOT NULL COMMENT '有効フラグ' DEFAULT 1, \`created_at\` datetime(6) NOT NULL COMMENT '作成日時' DEFAULT CURRENT_TIMESTAMP(6), \`updated_at\` datetime(6) NOT NULL COMMENT '更新日時' DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6), \`deleted_at\` datetime(6) NULL COMMENT '削除日時', PRIMARY KEY (\`id\`)) ENGINE=InnoDB`,
    );
    await queryRunner.query(
      `CREATE TABLE \`item_variation_item_attribute_values\` (\`id\` int NOT NULL AUTO_INCREMENT, \`admin_id\` int NOT NULL COMMENT '管理者ID', \`item_variation_id\` int NOT NULL COMMENT '商品バリエーションID', \`item_attribute_value_id\` int NOT NULL COMMENT '商品属性値ID', \`created_at\` datetime(6) NOT NULL COMMENT '作成日時' DEFAULT CURRENT_TIMESTAMP(6), \`updated_at\` datetime(6) NOT NULL COMMENT '更新日時' DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6), \`deleted_at\` datetime(6) NULL COMMENT '削除日時', PRIMARY KEY (\`id\`)) ENGINE=InnoDB`,
    );
    await queryRunner.query(
      `CREATE TABLE \`item_attribute_values\` (\`id\` int NOT NULL AUTO_INCREMENT, \`admin_id\` int NOT NULL COMMENT '管理者ID', \`item_attribute_id\` int NOT NULL COMMENT '商品属性ID', \`name\` varchar(255) NOT NULL COMMENT '属性値', \`is_enabled\` tinyint NOT NULL COMMENT '有効フラグ' DEFAULT 1, \`is_display\` tinyint NOT NULL COMMENT '表示フラグ' DEFAULT 1, \`created_at\` datetime(6) NOT NULL COMMENT '作成日時' DEFAULT CURRENT_TIMESTAMP(6), \`updated_at\` datetime(6) NOT NULL COMMENT '更新日時' DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6), \`deleted_at\` datetime(6) NULL COMMENT '削除日時', PRIMARY KEY (\`id\`)) ENGINE=InnoDB`,
    );
    await queryRunner.query(
      `CREATE TABLE \`item_attributes\` (\`id\` int NOT NULL AUTO_INCREMENT, \`admin_id\` int NOT NULL COMMENT '管理者ID', \`item_id\` int NOT NULL COMMENT '商品ID', \`name\` varchar(255) NOT NULL COMMENT '属性名', \`is_enabled\` tinyint NOT NULL COMMENT '有効フラグ' DEFAULT 1, \`created_at\` datetime(6) NOT NULL COMMENT '作成日時' DEFAULT CURRENT_TIMESTAMP(6), \`updated_at\` datetime(6) NOT NULL COMMENT '更新日時' DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6), \`deleted_at\` datetime(6) NULL COMMENT '削除日時', PRIMARY KEY (\`id\`)) ENGINE=InnoDB`,
    );
    await queryRunner.query(
      `CREATE TABLE \`item_labels\` (\`id\` int NOT NULL AUTO_INCREMENT, \`admin_id\` int NOT NULL COMMENT 'Admin ID', \`name\` varchar(255) NOT NULL COMMENT 'Label name', \`color\` varchar(255) NOT NULL COMMENT 'Label description', \`background_color\` varchar(7) NULL COMMENT 'Background color', \`is_enabled\` tinyint NOT NULL COMMENT 'Enabled flag' DEFAULT 1, \`created_at\` datetime(6) NOT NULL COMMENT 'Created at' DEFAULT CURRENT_TIMESTAMP(6), \`updated_at\` datetime(6) NOT NULL COMMENT 'Updated at' DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6), \`deleted_at\` datetime(6) NULL COMMENT 'Deleted at', PRIMARY KEY (\`id\`)) ENGINE=InnoDB`,
    );
    await queryRunner.query(
      `CREATE TABLE \`item_item_labels\` (\`id\` int NOT NULL AUTO_INCREMENT, \`admin_id\` int NOT NULL COMMENT '管理者ID', \`item_id\` int NOT NULL COMMENT '商品ID', \`item_label_id\` int NOT NULL COMMENT '商品ラベルID', \`is_enabled\` tinyint NOT NULL COMMENT '有効フラグ' DEFAULT 1, \`created_at\` datetime(6) NOT NULL COMMENT '作成日時' DEFAULT CURRENT_TIMESTAMP(6), \`updated_at\` datetime(6) NOT NULL COMMENT '更新日時' DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6), \`deleted_at\` datetime(6) NULL COMMENT '削除日時', PRIMARY KEY (\`id\`)) ENGINE=InnoDB`,
    );
    await queryRunner.query(
      `CREATE TABLE \`item_options\` (\`id\` int NOT NULL AUTO_INCREMENT, \`admin_id\` int NOT NULL COMMENT 'Admin ID', \`item_id\` int NOT NULL COMMENT 'Item ID', \`name\` varchar(255) NOT NULL COMMENT 'Option Name', \`sort_no\` int NULL COMMENT 'Sort Order', \`is_required\` tinyint NOT NULL COMMENT 'Required Flag', \`is_enabled\` tinyint NOT NULL COMMENT 'Enabled Flag / Logical Deletion is separate', \`created_at\` datetime(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6), \`updated_at\` datetime(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6), \`deleted_at\` datetime(6) NULL, PRIMARY KEY (\`id\`)) ENGINE=InnoDB`,
    );
    await queryRunner.query(
      `CREATE TABLE \`item_option_values\` (\`id\` int NOT NULL AUTO_INCREMENT, \`admin_id\` int NOT NULL COMMENT 'Admin ID', \`item_option_id\` int NOT NULL COMMENT 'Item Option ID', \`name\` varchar(255) NOT NULL COMMENT 'Option Value Name', \`price\` int NOT NULL COMMENT 'Price', \`is_enabled\` tinyint NOT NULL COMMENT 'Enabled Flag / Logical Deletion is separate', \`created_at\` datetime(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6), \`updated_at\` datetime(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6), \`deleted_at\` datetime(6) NULL, PRIMARY KEY (\`id\`)) ENGINE=InnoDB`,
    );
    await queryRunner.query(
      `CREATE TABLE \`order_sales\` (\`id\` int NOT NULL AUTO_INCREMENT COMMENT 'ID', \`admin_id\` int NOT NULL COMMENT '管理者ID', \`order_id\` int NOT NULL COMMENT '注文ID', \`name\` varchar(255) NOT NULL COMMENT '売上名称', \`price\` int NOT NULL COMMENT '金額' DEFAULT '0', \`quantity\` int NOT NULL COMMENT '数量' DEFAULT '1', \`is_subscription\` tinyint NOT NULL COMMENT 'サブスクリプションフラグ' DEFAULT 0, \`item_id\` int NULL COMMENT 'アイテムID', \`item_variation_id\` int NULL COMMENT 'アイテムバリエーションID', \`item_option_value_id\` int NULL COMMENT 'アイテムオプション値ID', \`sale_type_id\` int NOT NULL COMMENT '売上タイプID' DEFAULT '999', \`is_enabled\` tinyint NOT NULL COMMENT '有効フラグ/論理削除は別' DEFAULT 1, \`created_at\` datetime(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6), \`updated_at\` datetime(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6), \`deleted_at\` datetime(6) NULL COMMENT '論理削除日時', PRIMARY KEY (\`id\`)) ENGINE=InnoDB`,
    );
    await queryRunner.query(
      `CREATE TABLE \`item_statuses\` (\`id\` int NOT NULL AUTO_INCREMENT COMMENT 'ID', \`admin_id\` int NOT NULL COMMENT 'Admin ID', \`item_id\` int NOT NULL COMMENT 'Item ID', \`name\` varchar(255) NOT NULL COMMENT 'Status Name', \`member_id\` int NULL COMMENT 'Member ID', \`sort_no\` int NOT NULL COMMENT 'Sort Number' DEFAULT '0', \`is_enabled\` tinyint NOT NULL COMMENT 'Enabled Flag' DEFAULT 1, \`is_complete\` tinyint NOT NULL COMMENT 'Completed Flag' DEFAULT 0, \`created_at\` datetime(6) NOT NULL COMMENT 'Created At' DEFAULT CURRENT_TIMESTAMP(6), \`updated_at\` datetime(6) NOT NULL COMMENT 'Updated At' DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6), \`deleted_at\` datetime(6) NULL COMMENT 'Deleted At', PRIMARY KEY (\`id\`)) ENGINE=InnoDB`,
    );
    await queryRunner.query(
      `CREATE TABLE \`shipping_methods\` (\`id\` int NOT NULL AUTO_INCREMENT, \`admin_id\` int NOT NULL, \`name\` varchar(255) NOT NULL, \`is_enabled\` tinyint NOT NULL DEFAULT 1, \`created_at\` datetime(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6), \`updated_at\` datetime(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6), \`deleted_at\` datetime(6) NULL, PRIMARY KEY (\`id\`)) ENGINE=InnoDB`,
    );
    await queryRunner.query(
      `CREATE TABLE \`shipping_method_variations\` (\`id\` int NOT NULL AUTO_INCREMENT, \`admin_id\` int NOT NULL, \`shipping_method_id\` int NOT NULL, \`name\` varchar(255) NOT NULL, \`price\` decimal(10,2) NOT NULL DEFAULT '0.00', \`is_enabled\` tinyint NOT NULL DEFAULT 1, \`created_at\` datetime(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6), \`updated_at\` datetime(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6), \`deleted_at\` datetime(6) NULL, PRIMARY KEY (\`id\`)) ENGINE=InnoDB`,
    );
    await queryRunner.query(
      `CREATE TABLE \`order_item_variations\` (\`id\` int NOT NULL AUTO_INCREMENT COMMENT 'ID', \`admin_id\` int NOT NULL COMMENT '管理者ID', \`order_item_id\` int NOT NULL COMMENT '注文アイテムID', \`item_variation_id\` int NOT NULL COMMENT 'アイテムバリエーションID', \`quantity\` int NOT NULL COMMENT '数量' DEFAULT '1', \`price\` int NOT NULL COMMENT '価格' DEFAULT '0', \`is_enabled\` tinyint NOT NULL COMMENT '有効フラグ/論理削除は別' DEFAULT 1, \`created_at\` datetime(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6), \`updated_at\` datetime(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6), \`deleted_at\` datetime(6) NULL COMMENT '論理削除日時', PRIMARY KEY (\`id\`)) ENGINE=InnoDB`,
    );
    await queryRunner.query(
      `CREATE TABLE \`order_items\` (\`id\` int NOT NULL AUTO_INCREMENT COMMENT 'ID', \`admin_id\` int NOT NULL COMMENT '管理者ID', \`order_id\` int NOT NULL COMMENT '注文ID', \`item_id\` int NOT NULL COMMENT 'アイテムID', \`shipping_method_variation_id\` int NULL COMMENT '配送方法バリエーションID', \`item_status_id\` int NOT NULL COMMENT 'ステータスID', \`is_subscription\` tinyint NOT NULL COMMENT 'サブスクリプションフラグ' DEFAULT 0, \`subscription_id\` varchar(255) NULL COMMENT 'サブスクリプションID', \`is_enabled\` tinyint NOT NULL COMMENT '有効フラグ/論理削除は別' DEFAULT 1, \`created_at\` datetime(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6), \`updated_at\` datetime(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6), \`deleted_at\` datetime(6) NULL COMMENT '論理削除日時', PRIMARY KEY (\`id\`)) ENGINE=InnoDB`,
    );
    await queryRunner.query(
      `CREATE TABLE \`item_user_voices\` (\`id\` int NOT NULL AUTO_INCREMENT, \`admin_id\` int NOT NULL COMMENT 'Admin ID', \`item_id\` int NOT NULL COMMENT 'Item ID', \`title\` varchar(255) NULL COMMENT 'Display Name (nickname, etc.)', \`message\` varchar(255) NULL COMMENT 'Body (impressions, reviews)', \`is_enabled\` tinyint NOT NULL COMMENT 'Enabled Flag / Logical Deletion is separate', \`created_at\` datetime(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6), \`updated_at\` datetime(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6), \`deleted_at\` datetime(6) NULL COMMENT 'Logical Deletion Date/Time', PRIMARY KEY (\`id\`)) ENGINE=InnoDB`,
    );
    await queryRunner.query(
      `CREATE TABLE \`items\` (\`id\` int NOT NULL AUTO_INCREMENT, \`admin_id\` int NOT NULL COMMENT 'Admin ID', \`name\` varchar(255) NOT NULL COMMENT 'Product Name', \`service_id\` varchar(255) NULL COMMENT 'Service ID (for migration from old Passukuru system)', \`stripe_product_id\` varchar(255) NULL COMMENT 'Stripe Product ID', \`description_original\` text NULL COMMENT 'Original Product Description', \`sort_no\` int NOT NULL COMMENT 'Sort Order', \`cart_button_type_id\` int NOT NULL COMMENT 'Cart Button Type ID', \`is_quantity_displayed\` tinyint NOT NULL COMMENT 'Quantity Display Flag', \`is_stock_management\` tinyint NOT NULL COMMENT 'Stock Management', \`is_stopped\` tinyint NOT NULL COMMENT 'Sales Stop Flag', \`is_hidden\` tinyint NOT NULL COMMENT 'Hidden Flag', \`is_variation\` tinyint NOT NULL COMMENT 'Variation Flag', \`is_subscription\` tinyint NOT NULL COMMENT 'Subscription Purchase Flag', \`delivery\` text NULL COMMENT 'Delivery Estimate', \`remarks\` text NULL COMMENT 'Customer Message (Order Email Content)', \`product_delivery_time\` text NULL COMMENT 'Product Delivery Time', \`payment_method_and_timing\` text NULL COMMENT 'Payment Method and Timing', \`about_returns_exchanges_cancellations\` text NULL COMMENT 'About Returns, Exchanges, Cancellations', \`return_date\` text NULL COMMENT 'Return Deadline', \`return_shipping\` text NULL COMMENT 'Return Shipping Cost', \`product_information_etc\` text NULL COMMENT 'Other Product Information', \`company\` varchar(255) NULL COMMENT 'Company Name', \`division\` varchar(255) NULL COMMENT 'Location/Address', \`tel\` text NULL COMMENT 'Phone Number', \`manager_name\` text NULL COMMENT 'Representative/Manager Name', \`member_period_type_id\` bigint UNSIGNED NULL COMMENT 'Membership Period Type ID', \`profit_level_count\` bigint UNSIGNED NULL COMMENT 'Profit Level Count (null=> No reward, 0=> Retailer, 1=> Higher-level store (1st tier), 2=> Higher-level store (2nd tier))', \`shipping_method_id\` bigint UNSIGNED NULL COMMENT 'Shipping Method ID', \`contact_email\` varchar(255) NULL COMMENT 'Contact Person Email', \`summary\` longtext NULL COMMENT 'Product Summary', \`short_summary\` text NULL COMMENT 'Product Summary (Short)', \`is_enabled\` tinyint NOT NULL COMMENT 'Enabled Flag / Logical Deletion is separate', \`created_at\` datetime(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6), \`updated_at\` datetime(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6), \`deleted_at\` datetime(6) NULL COMMENT 'Logical Deletion Date/Time', PRIMARY KEY (\`id\`)) ENGINE=InnoDB`,
    );
    await queryRunner.query(
      `CREATE TABLE \`item_variation_images\` (\`id\` int NOT NULL AUTO_INCREMENT, \`admin_id\` int NOT NULL COMMENT 'Admin ID', \`item_variation_id\` int NOT NULL COMMENT 'Item Variation ID', \`file_id\` int NOT NULL COMMENT 'File ID', \`is_enabled\` tinyint NOT NULL COMMENT 'Enabled Flag / Logical Deletion is separate', \`created_at\` datetime(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6), \`updated_at\` datetime(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6), \`deleted_at\` datetime(6) NULL, PRIMARY KEY (\`id\`)) ENGINE=InnoDB`,
    );
    await queryRunner.query(
      `CREATE TABLE \`item_variation_profits\` (\`id\` int NOT NULL AUTO_INCREMENT, \`admin_id\` int NOT NULL COMMENT 'Admin ID', \`item_variation_id\` int NOT NULL COMMENT 'Item Variation ID', \`profit_target_level\` int NOT NULL COMMENT 'Reward Target Level (0=Retailer / 1=Superior Store / 2 int)', \`profit_rate\` int NULL COMMENT 'Rate (%)', \`profit_fixed\` int NULL COMMENT 'Fixed Reward Amount', \`is_enabled\` tinyint NOT NULL COMMENT 'Enabled Flag', \`created_at\` datetime(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6), \`updated_at\` datetime(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6), \`deleted_at\` datetime(6) NULL, PRIMARY KEY (\`id\`)) ENGINE=InnoDB`,
    );
    await queryRunner.query(
      `CREATE TABLE \`item_variations\` (\`id\` int NOT NULL AUTO_INCREMENT, \`admin_id\` int NOT NULL COMMENT 'Admin ID', \`item_id\` int NOT NULL COMMENT 'Item ID', \`stripe_price_id\` varchar(255) NULL COMMENT 'Stripe Price ID', \`name\` varchar(255) NULL COMMENT 'Variation Name (e.g., White /)', \`price\` int NULL COMMENT 'Tax-included selling price', \`initial_price\` int NULL COMMENT 'Initial cost', \`cost\` int NULL COMMENT 'Cost price', \`short_summary\` text NULL COMMENT 'Short summary', \`member_period_type_id\` bigint UNSIGNED NULL COMMENT 'Membership Period Type ID', \`total_profit\` int NULL COMMENT 'Total reward amount', \`purchase_price\` int NULL COMMENT 'Purchase price', \`purchase_agent_id\` int NULL COMMENT 'Purchase Agent ID', \`is_enabled\` tinyint NOT NULL COMMENT 'Enabled Flag / Logical Deletion is separate', \`created_at\` datetime(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6), \`updated_at\` datetime(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6), \`deleted_at\` datetime(6) NULL, PRIMARY KEY (\`id\`)) ENGINE=InnoDB`,
    );
    await queryRunner.query(
      `CREATE TABLE \`order_profits\` (\`id\` int NOT NULL AUTO_INCREMENT COMMENT 'ID', \`admin_id\` int NOT NULL COMMENT '管理者ID', \`order_id\` int NOT NULL COMMENT '注文ID', \`agent_id\` int NOT NULL COMMENT '代理店ID', \`profit_target_level\` int NOT NULL COMMENT '報酬対象レベル（販売者: 0 / 上位: 1 / 最上位: 2）' DEFAULT '0', \`profit\` int NOT NULL COMMENT '利益金額' DEFAULT '0', \`quantity\` int NOT NULL COMMENT '数量' DEFAULT '1', \`item_variation_id\` int NULL COMMENT 'バリエーションID', \`is_payment\` tinyint NOT NULL COMMENT '支払いフラグ（0: 未支払い / 1: 支払い済み）' DEFAULT 0, \`is_enabled\` tinyint NOT NULL COMMENT '有効フラグ/論理削除は別' DEFAULT 1, \`created_at\` datetime(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6), \`updated_at\` datetime(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6), \`deleted_at\` datetime(6) NULL COMMENT '論理削除日時', PRIMARY KEY (\`id\`)) ENGINE=InnoDB`,
    );
    await queryRunner.query(
      `CREATE TABLE \`agents\` (\`id\` int NOT NULL AUTO_INCREMENT COMMENT 'Primary key', \`admin_id\` int NOT NULL COMMENT 'Admin ID', \`uid\` varchar(255) NOT NULL COMMENT 'Agent UID', \`depth_number\` int NOT NULL COMMENT 'Agent depth level', \`name\` varchar(255) NOT NULL COMMENT 'Agent name', \`date_of_birth\` date NULL COMMENT 'Date of birth', \`member_id\` int NULL COMMENT 'Member ID', \`parent_agent_id\` int NULL COMMENT 'Parent agent ID', \`address\` varchar(255) NULL COMMENT 'Address', \`tel\` varchar(255) NULL COMMENT 'Phone number', \`email\` varchar(255) NOT NULL COMMENT 'Email address', \`password\` varchar(255) NOT NULL COMMENT 'Password', \`avatar_image_file_id\` int NULL COMMENT 'Avatar image file ID', \`manager_name\` varchar(255) NOT NULL COMMENT 'Manager name', \`bank_name\` varchar(255) NOT NULL COMMENT 'Bank name', \`bank_branch_name\` varchar(255) NOT NULL COMMENT 'Bank branch name', \`bank_type\` varchar(255) NOT NULL COMMENT 'Bank account type', \`bank_number\` varchar(255) NOT NULL COMMENT 'Bank account number', \`bank_user_name\` varchar(255) NOT NULL COMMENT 'Bank account holder name', \`is_bonus_setting_enabled\` tinyint(1) NOT NULL COMMENT 'Bonus setting enabled flag', \`status_type_id\` int NOT NULL COMMENT 'Status type ID', \`gtag\` varchar(255) NULL COMMENT 'gtag', \`memo\` text NULL COMMENT 'Memo', \`is_enabled\` tinyint(1) NOT NULL COMMENT 'Enabled flag / logical deletion is separate' DEFAULT 1, \`created_at\` datetime(6) NULL DEFAULT CURRENT_TIMESTAMP(6), \`updated_at\` datetime(6) NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6), \`deleted_at\` datetime(6) NULL COMMENT 'Logical deletion', PRIMARY KEY (\`id\`)) ENGINE=InnoDB`,
    );
    await queryRunner.query(
      `CREATE TABLE \`files\` (\`id\` int NOT NULL AUTO_INCREMENT, \`admin_id\` int NOT NULL, \`name\` varchar(255) NOT NULL, \`path\` varchar(255) NOT NULL, \`is_enabled\` tinyint NOT NULL COMMENT 'Active flag' DEFAULT 1, \`created_at\` datetime(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6), \`updated_at\` datetime(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6), \`deleted_at\` datetime(6) NULL COMMENT 'Logical deletion', PRIMARY KEY (\`id\`)) ENGINE=InnoDB`,
    );
    await queryRunner.query(
      `CREATE TABLE \`members\` (\`id\` int NOT NULL AUTO_INCREMENT COMMENT 'Primary key', \`admin_id\` int NOT NULL COMMENT 'Admin ID', \`status_type_id\` int NOT NULL, \`email\` varchar(255) NULL COMMENT 'Email address', \`password\` varchar(255) NOT NULL COMMENT 'Password member', \`avatar_image_file_id\` int NULL COMMENT 'Avatar Image', \`is_mail_notify_enabled\` tinyint NOT NULL DEFAULT 0, \`memo\` varchar(255) NULL, \`is_enabled\` tinyint NOT NULL COMMENT 'Active flag / logical deletion is separate' DEFAULT 1, \`created_at\` datetime(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6), \`updated_at\` datetime(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6), \`deleted_at\` datetime(6) NULL COMMENT 'Logical deletion', PRIMARY KEY (\`id\`)) ENGINE=InnoDB`,
    );
    await queryRunner.query(
      `CREATE TABLE \`order_costs\` (\`id\` int NOT NULL AUTO_INCREMENT COMMENT 'ID', \`admin_id\` int NOT NULL COMMENT '管理者ID', \`order_id\` int NOT NULL COMMENT '注文ID', \`name\` varchar(255) NOT NULL COMMENT '原価名称', \`cost\` int NOT NULL COMMENT '原価' DEFAULT '0', \`quantity\` int NOT NULL COMMENT '数量' DEFAULT '1', \`is_enabled\` tinyint NOT NULL COMMENT '有効フラグ/論理削除は別' DEFAULT 1, \`created_at\` datetime(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6), \`updated_at\` datetime(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6), \`deleted_at\` datetime(6) NULL COMMENT '論理削除日時', PRIMARY KEY (\`id\`)) ENGINE=InnoDB`,
    );
    await queryRunner.query(
      `CREATE TABLE \`order_payments\` (\`id\` int NOT NULL AUTO_INCREMENT COMMENT 'ID', \`admin_id\` int NOT NULL COMMENT '管理者ID', \`order_id\` int NOT NULL COMMENT '注文ID', \`stripe_session_id\` varchar(255) NULL COMMENT 'StripeセッションID', \`stripe_payment_intent_id\` varchar(255) NULL COMMENT 'Stripe支払いIntent ID', \`stripe_customer_id\` varchar(255) NULL COMMENT 'Stripe顧客ID', \`stripe_invoice_id\` varchar(255) NULL COMMENT 'Stripe請求書ID', \`stripe_charge_id\` varchar(255) NULL COMMENT 'Stripe決済ID', \`stripe_subscription_id\` varchar(255) NULL COMMENT 'StripeサブスクID', \`amount\` int NOT NULL COMMENT '支払金額', \`paid_at\` datetime NULL COMMENT '支払完了日時', \`fail_reason\` text NULL COMMENT '失敗理由', \`is_enabled\` tinyint NOT NULL COMMENT '有効フラグ/論理削除は別' DEFAULT 1, \`created_at\` datetime(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6), \`updated_at\` datetime(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6), \`deleted_at\` datetime(6) NULL COMMENT '論理削除日時', PRIMARY KEY (\`id\`)) ENGINE=InnoDB`,
    );
    await queryRunner.query(
      `CREATE TABLE \`orders\` (\`id\` int NOT NULL AUTO_INCREMENT COMMENT 'ID', \`admin_id\` int NOT NULL COMMENT '管理者ID', \`page_id\` int NULL COMMENT '購入元ページID', \`subscription_parent_order_id\` int NULL COMMENT 'サブスクリプション親注文ID', \`subscription_id\` int NULL COMMENT 'サブスクリプションID', \`user_id\` int NOT NULL COMMENT 'ユーザーID', \`name\` varchar(255) NULL COMMENT '案件名', \`member_id\` int NULL COMMENT '担当者ID', \`agent_id\` int NULL COMMENT '販売代理店ID', \`status_type_id\` int NOT NULL COMMENT '注文ステータス', \`order_user_company_name\` varchar(255) NULL COMMENT '注文者会社名', \`order_user_company_department\` varchar(255) NULL COMMENT '注文者会社部署', \`order_user_company_position\` varchar(255) NULL COMMENT '注文者会社役職', \`order_user_name\` varchar(255) NULL COMMENT '注文者名前', \`order_user_name_kana\` varchar(255) NULL COMMENT '注文者名前カナ', \`order_user_post_code\` varchar(255) NULL COMMENT '注文者郵便番号', \`order_user_zip\` varchar(255) NULL COMMENT '注文者郵便番号（別名）', \`order_user_pref_type_id\` bigint NULL COMMENT '注文者都道府県', \`order_user_address\` varchar(255) NULL COMMENT '注文者住所', \`order_user_address1\` varchar(255) NULL COMMENT '注文者住所1', \`order_user_address2\` varchar(255) NULL COMMENT '注文者住所2', \`order_user_tel\` varchar(255) NULL COMMENT '注文者電話番号', \`order_user_email\` varchar(255) NULL COMMENT '注文者メールアドレス', \`order_user_date_of_birth\` date NULL COMMENT '注文者生年月日', \`introducer_name\` varchar(255) NULL COMMENT '注文者紹介者名', \`memo\` text NULL COMMENT 'メモ', \`orderUserMemo\` text NULL COMMENT '注文者メモ', \`payment_price\` int NULL COMMENT '支払金額', \`payment_at\` datetime NULL COMMENT '支払日時', \`payment_method_type_id\` int NOT NULL COMMENT '支払方法', \`tracking_number\` varchar(255) NULL COMMENT '配送伝票番号', \`delivery_date\` varchar(255) NULL COMMENT '配送予定日', \`hope_contact_date\` varchar(255) NULL COMMENT '希望連絡日時', \`applicant_contact_name\` varchar(255) NULL COMMENT '申込者担当者名', \`content\` text NULL COMMENT 'お問い合わせ内容', \`is_enabled\` tinyint NOT NULL COMMENT '有効フラグ/論理削除は別' DEFAULT 1, \`created_at\` datetime(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6), \`updated_at\` datetime(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6), \`deleted_at\` datetime(6) NULL COMMENT '論理削除', PRIMARY KEY (\`id\`)) ENGINE=InnoDB`,
    );
    await queryRunner.query(
      `CREATE TABLE \`group_users\` (\`id\` int NOT NULL AUTO_INCREMENT COMMENT 'Primary key', \`admin_id\` int NOT NULL COMMENT 'Admin ID', \`name\` varchar(255) NOT NULL COMMENT 'Group name', \`about\` text NULL COMMENT 'Overview', \`is_enabled\` tinyint(1) NOT NULL COMMENT 'Enabled flag / logical deletion is separate' DEFAULT 1, \`created_at\` datetime(6) NULL DEFAULT CURRENT_TIMESTAMP(6), \`updated_at\` datetime(6) NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6), \`deleted_at\` datetime(6) NULL COMMENT 'Logical deletion date/time', PRIMARY KEY (\`id\`)) ENGINE=InnoDB`,
    );
    await queryRunner.query(
      `CREATE TABLE \`group_user_users\` (\`id\` int NOT NULL AUTO_INCREMENT COMMENT 'Primary key', \`admin_id\` int NOT NULL COMMENT 'Admin ID', \`group_user_id\` int NOT NULL COMMENT 'Group user ID', \`user_id\` int NOT NULL COMMENT 'User ID', \`is_enabled\` tinyint(1) NOT NULL COMMENT 'Enabled flag / logical deletion is separate' DEFAULT 1, \`created_at\` datetime(6) NULL DEFAULT CURRENT_TIMESTAMP(6), \`updated_at\` datetime(6) NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6), \`deleted_at\` datetime(6) NULL COMMENT 'Logical deletion date/time', PRIMARY KEY (\`id\`)) ENGINE=InnoDB`,
    );
    await queryRunner.query(
      `CREATE TABLE \`users\` (\`id\` int NOT NULL AUTO_INCREMENT COMMENT 'Primary key', \`admin_id\` int NOT NULL COMMENT 'Admin ID', \`page_id\` int NULL COMMENT 'Purchase source page ID', \`name\` varchar(255) NOT NULL COMMENT 'Full name', \`name_kana\` varchar(255) NULL COMMENT 'Full name in Kana', \`nickname\` varchar(255) NULL COMMENT 'Nickname', \`company_name\` varchar(255) NULL COMMENT 'Company name', \`date_of_birth\` date NULL COMMENT 'Date of birth', \`post_code\` varchar(255) NULL COMMENT 'Postal code', \`pref_type_id\` int NULL COMMENT 'Prefecture', \`address\` varchar(255) NULL COMMENT 'Address', \`tel\` varchar(255) NULL COMMENT 'Phone number', \`email\` varchar(255) NOT NULL COMMENT 'Email address', \`password\` varchar(255) NOT NULL COMMENT 'Password', \`is_enabled\` tinyint NOT NULL COMMENT 'Active flag / logical deletion is separate' DEFAULT 1, \`created_at\` datetime(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6), \`updated_at\` datetime(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6), \`deleted_at\` datetime(6) NULL COMMENT 'Logical deletion', PRIMARY KEY (\`id\`)) ENGINE=InnoDB`,
    );
    await queryRunner.query(
      `CREATE TABLE \`admins\` (\`id\` int NOT NULL AUTO_INCREMENT COMMENT 'Primary key', \`email\` varchar(255) NOT NULL COMMENT 'Email address for login', \`password\` varchar(255) NOT NULL COMMENT 'Password (hashed)', \`company\` varchar(255) NOT NULL COMMENT 'Company name', \`address\` varchar(255) NOT NULL COMMENT 'Address', \`stripe_publishable_key\` varchar(255) NULL COMMENT 'Stripe public key', \`stripe_secret_key\` varchar(255) NULL COMMENT 'Stripe secret key', \`avatar_image_file_id\` int NULL COMMENT 'Avatar image file ID', \`agent_image_file_id\` int NULL COMMENT 'Agent image file ID', \`terms_file_id\` int NULL COMMENT 'Terms file ID', \`rule_file_id\` int NULL COMMENT 'Terms file ID', \`contact_email\` varchar(255) NULL COMMENT 'Contact email address', \`manager_name\` varchar(255) NULL COMMENT 'Manager name', \`product_delivery_time\` text NULL COMMENT 'Product delivery time text', \`payment_method_and_timing\` text NOT NULL COMMENT 'Payment method and timing text', \`about_returns_exchanges_cancellations\` text NOT NULL COMMENT 'About returns, exchanges, and cancellations text', \`return_date\` text NOT NULL COMMENT 'Payment method and timing text', \`return_shipping\` text NOT NULL COMMENT 'Payment method and timing text', \`product_information_etc\` text NOT NULL COMMENT 'Product information and etc text', \`secondhand_dealer\` text NOT NULL COMMENT 'Product information and etc text', \`is_sale_passed_to_parent\` text NOT NULL COMMENT 'Is sale passed to parent text', \`is_enabled\` tinyint NOT NULL COMMENT 'Active flag / logical deletion is separate' DEFAULT 1, \`created_at\` datetime(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6), \`updated_at\` datetime(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6), \`deleted_at\` datetime(6) NULL COMMENT 'Logical deletion', UNIQUE INDEX \`IDX_051db7d37d478a69a7432df147\` (\`email\`), PRIMARY KEY (\`id\`)) ENGINE=InnoDB`,
    );
    await queryRunner.query(
      `CREATE TABLE \`order_stripe_logs\` (\`id\` int NOT NULL AUTO_INCREMENT COMMENT 'ID', \`admin_id\` int NOT NULL COMMENT '管理者ID', \`order_id\` int NOT NULL COMMENT '注文ID', \`created_type_id\` int NOT NULL COMMENT '作成ステータス', \`title\` varchar(255) NULL COMMENT 'タイトル', \`url\` varchar(1000) NULL COMMENT 'URL', \`body\` mediumtext NULL COMMENT 'ボディ', \`is_enabled\` tinyint NOT NULL COMMENT '有効フラグ/論理削除は別' DEFAULT 1, \`created_at\` datetime(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6), \`updated_at\` datetime(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6), \`deleted_at\` datetime(6) NULL COMMENT '論理削除日時', PRIMARY KEY (\`id\`)) ENGINE=InnoDB`,
    );
    await queryRunner.query(
      `CREATE TABLE \`user_mails\` (\`id\` int NOT NULL AUTO_INCREMENT COMMENT 'Primary key', \`admin_id\` int NOT NULL COMMENT 'Admin ID', \`temp_user_id_all\` varchar(255) NULL COMMENT 'Store all user IDs as CSV', \`title\` varchar(255) NOT NULL COMMENT 'Title', \`body\` mediumtext NOT NULL COMMENT 'Body', \`send_at\` datetime NULL COMMENT 'Send date/time', \`is_can_send\` tinyint(1) NOT NULL COMMENT 'Can send flag' DEFAULT 0, \`is_completed\` tinyint(1) NOT NULL COMMENT 'Completed send flag' DEFAULT 0, \`is_enabled\` tinyint(1) NOT NULL COMMENT 'Enabled flag / logical deletion is separate' DEFAULT 1, \`created_at\` datetime(6) NULL DEFAULT CURRENT_TIMESTAMP(6), \`updated_at\` datetime(6) NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6), \`deleted_at\` datetime(6) NULL COMMENT 'Logical deletion date/time', PRIMARY KEY (\`id\`)) ENGINE=InnoDB`,
    );
    await queryRunner.query(
      `CREATE TABLE \`domains\` (\`id\` int NOT NULL AUTO_INCREMENT COMMENT 'Primary key', \`admin_id\` int NOT NULL COMMENT 'Admin ID', \`domain\` varchar(255) NOT NULL COMMENT 'Domain name', \`created_at\` datetime(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6), \`updated_at\` datetime(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6), \`deleted_at\` datetime(6) NULL COMMENT 'Logical deletion', PRIMARY KEY (\`id\`)) ENGINE=InnoDB`,
    );
    await queryRunner.query(
      `CREATE TABLE \`master_admins\` (\`id\` int NOT NULL AUTO_INCREMENT COMMENT 'Primary key', \`email\` varchar(255) NOT NULL COMMENT 'Email address for login', \`password\` varchar(255) NOT NULL COMMENT 'Password (hashed)', \`is_enabled\` tinyint NOT NULL COMMENT 'Active flag / logical deletion is separate' DEFAULT 1, \`created_at\` datetime(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6), \`updated_at\` datetime(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6), \`deleted_at\` datetime(6) NULL COMMENT 'Logical deletion', UNIQUE INDEX \`IDX_4655559bcd920514e69893c25f\` (\`email\`), PRIMARY KEY (\`id\`)) ENGINE=InnoDB`,
    );
    await queryRunner.query(
      `ALTER TABLE \`pages\` ADD CONSTRAINT \`FK_4efee1a2f626d6259ceb441e7b7\` FOREIGN KEY (\`admin_id\`) REFERENCES \`admins\`(\`id\`) ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE \`categories\` ADD CONSTRAINT \`FK_fd4e24e1bebcb8907ef0feeed3f\` FOREIGN KEY (\`admin_id\`) REFERENCES \`admins\`(\`id\`) ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE \`item_categories\` ADD CONSTRAINT \`FK_37d92b90b25ca5e1738262561a9\` FOREIGN KEY (\`admin_id\`) REFERENCES \`admins\`(\`id\`) ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE \`item_categories\` ADD CONSTRAINT \`FK_a64b7fc80dae231bad4c54e00dd\` FOREIGN KEY (\`item_id\`) REFERENCES \`items\`(\`id\`) ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE \`item_categories\` ADD CONSTRAINT \`FK_85aa6c4dd057e26e08b1d3919fd\` FOREIGN KEY (\`category_id\`) REFERENCES \`categories\`(\`id\`) ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE \`item_variation_item_attribute_values\` ADD CONSTRAINT \`FK_0de11d8a5fac52cf0325674705b\` FOREIGN KEY (\`admin_id\`) REFERENCES \`admins\`(\`id\`) ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE \`item_variation_item_attribute_values\` ADD CONSTRAINT \`FK_5c426f3c1f387c0f31b77a3cda7\` FOREIGN KEY (\`item_variation_id\`) REFERENCES \`item_variations\`(\`id\`) ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE \`item_variation_item_attribute_values\` ADD CONSTRAINT \`FK_cf8c59e762456a1f4b14e97150f\` FOREIGN KEY (\`item_attribute_value_id\`) REFERENCES \`item_attribute_values\`(\`id\`) ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE \`item_attribute_values\` ADD CONSTRAINT \`FK_96c259be9c83725c88312d7dc45\` FOREIGN KEY (\`admin_id\`) REFERENCES \`admins\`(\`id\`) ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE \`item_attribute_values\` ADD CONSTRAINT \`FK_7649ff191cd1f97af1c78f2b133\` FOREIGN KEY (\`item_attribute_id\`) REFERENCES \`item_attributes\`(\`id\`) ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE \`item_attributes\` ADD CONSTRAINT \`FK_30aebfbb2330c7332274fc38d2a\` FOREIGN KEY (\`admin_id\`) REFERENCES \`admins\`(\`id\`) ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE \`item_attributes\` ADD CONSTRAINT \`FK_8d20677e9b0f76dc09ad3495d22\` FOREIGN KEY (\`item_id\`) REFERENCES \`items\`(\`id\`) ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE \`item_labels\` ADD CONSTRAINT \`FK_4bd682d4cfc99ffda1390d24342\` FOREIGN KEY (\`admin_id\`) REFERENCES \`admins\`(\`id\`) ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE \`item_item_labels\` ADD CONSTRAINT \`FK_b95c3f6433ebad9c48ccbfe191f\` FOREIGN KEY (\`admin_id\`) REFERENCES \`admins\`(\`id\`) ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE \`item_item_labels\` ADD CONSTRAINT \`FK_41e0fa2c5332f1e3f804d0dd85a\` FOREIGN KEY (\`item_id\`) REFERENCES \`items\`(\`id\`) ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE \`item_item_labels\` ADD CONSTRAINT \`FK_6bf1cb07628fe84df1421e14899\` FOREIGN KEY (\`item_label_id\`) REFERENCES \`item_labels\`(\`id\`) ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE \`item_options\` ADD CONSTRAINT \`FK_f0bdceee817862789d05677ca21\` FOREIGN KEY (\`admin_id\`) REFERENCES \`admins\`(\`id\`) ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE \`item_options\` ADD CONSTRAINT \`FK_b0cad458c2fd6092fee763dfef2\` FOREIGN KEY (\`item_id\`) REFERENCES \`items\`(\`id\`) ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE \`item_option_values\` ADD CONSTRAINT \`FK_ab54f3756523718f60d761689a7\` FOREIGN KEY (\`admin_id\`) REFERENCES \`admins\`(\`id\`) ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE \`item_option_values\` ADD CONSTRAINT \`FK_979d960e2fb47471b2ce612ce35\` FOREIGN KEY (\`item_option_id\`) REFERENCES \`item_options\`(\`id\`) ON DELETE NO ACTION ON UPDATE NO ACTION`,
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
      `ALTER TABLE \`item_statuses\` ADD CONSTRAINT \`FK_41e6e5c93b8881029caca9d0c26\` FOREIGN KEY (\`admin_id\`) REFERENCES \`admins\`(\`id\`) ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE \`item_statuses\` ADD CONSTRAINT \`FK_0950adfc33538b86bae4eaab8e9\` FOREIGN KEY (\`item_id\`) REFERENCES \`items\`(\`id\`) ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE \`shipping_methods\` ADD CONSTRAINT \`FK_ce083975e5889f3455681eb6285\` FOREIGN KEY (\`admin_id\`) REFERENCES \`admins\`(\`id\`) ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE \`shipping_method_variations\` ADD CONSTRAINT \`FK_49019b699050d9b1ea815b987ea\` FOREIGN KEY (\`admin_id\`) REFERENCES \`admins\`(\`id\`) ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE \`shipping_method_variations\` ADD CONSTRAINT \`FK_6b52f1fbe45a7372c981b8b573b\` FOREIGN KEY (\`shipping_method_id\`) REFERENCES \`shipping_methods\`(\`id\`) ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE \`order_item_variations\` ADD CONSTRAINT \`FK_d54f418682f777d588b979c6ef8\` FOREIGN KEY (\`admin_id\`) REFERENCES \`admins\`(\`id\`) ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE \`order_item_variations\` ADD CONSTRAINT \`FK_11b50b9c98196accd160af6a73b\` FOREIGN KEY (\`order_item_id\`) REFERENCES \`order_items\`(\`id\`) ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE \`order_item_variations\` ADD CONSTRAINT \`FK_1805998feb3cdfc1c3b96c71502\` FOREIGN KEY (\`item_variation_id\`) REFERENCES \`item_variations\`(\`id\`) ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE \`order_items\` ADD CONSTRAINT \`FK_731ac08b2c62b045c7eb16b3caa\` FOREIGN KEY (\`admin_id\`) REFERENCES \`admins\`(\`id\`) ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE \`order_items\` ADD CONSTRAINT \`FK_145532db85752b29c57d2b7b1f1\` FOREIGN KEY (\`order_id\`) REFERENCES \`orders\`(\`id\`) ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE \`order_items\` ADD CONSTRAINT \`FK_de591fd3dc04191ab115c03eab1\` FOREIGN KEY (\`item_id\`) REFERENCES \`items\`(\`id\`) ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE \`order_items\` ADD CONSTRAINT \`FK_b4f43ba07d1181da1c4345c70b1\` FOREIGN KEY (\`item_status_id\`) REFERENCES \`item_statuses\`(\`id\`) ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE \`order_items\` ADD CONSTRAINT \`FK_468578057ce03619619bff8b58d\` FOREIGN KEY (\`shipping_method_variation_id\`) REFERENCES \`shipping_method_variations\`(\`id\`) ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE \`item_user_voices\` ADD CONSTRAINT \`FK_1a49008d045e1e7c63dad4903f0\` FOREIGN KEY (\`admin_id\`) REFERENCES \`admins\`(\`id\`) ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE \`item_user_voices\` ADD CONSTRAINT \`FK_483eaec8a655ffa8de87565839b\` FOREIGN KEY (\`item_id\`) REFERENCES \`items\`(\`id\`) ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE \`items\` ADD CONSTRAINT \`FK_f6ace4864ad9d6eafbe613e643d\` FOREIGN KEY (\`admin_id\`) REFERENCES \`admins\`(\`id\`) ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE \`item_variation_images\` ADD CONSTRAINT \`FK_797e31be608f4231aa77849659c\` FOREIGN KEY (\`admin_id\`) REFERENCES \`admins\`(\`id\`) ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE \`item_variation_images\` ADD CONSTRAINT \`FK_3b71697e3338d1b4f0115f7c5fa\` FOREIGN KEY (\`item_variation_id\`) REFERENCES \`item_variations\`(\`id\`) ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE \`item_variation_images\` ADD CONSTRAINT \`FK_f7b157fa93b3c1a207976c7c6cc\` FOREIGN KEY (\`file_id\`) REFERENCES \`files\`(\`id\`) ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE \`item_variation_profits\` ADD CONSTRAINT \`FK_f77c84678d6ed9b030d03ac5037\` FOREIGN KEY (\`admin_id\`) REFERENCES \`admins\`(\`id\`) ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE \`item_variation_profits\` ADD CONSTRAINT \`FK_9b5d109303f9abf16c54db9cfc5\` FOREIGN KEY (\`item_variation_id\`) REFERENCES \`item_variations\`(\`id\`) ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE \`item_variations\` ADD CONSTRAINT \`FK_9b4bd9f341f834dfefb16826c02\` FOREIGN KEY (\`admin_id\`) REFERENCES \`admins\`(\`id\`) ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE \`item_variations\` ADD CONSTRAINT \`FK_efae4c32dfc1235b91ed4703d47\` FOREIGN KEY (\`item_id\`) REFERENCES \`items\`(\`id\`) ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE \`item_variations\` ADD CONSTRAINT \`FK_f1d732f36011c68be59ef332d56\` FOREIGN KEY (\`purchase_agent_id\`) REFERENCES \`agents\`(\`id\`) ON DELETE NO ACTION ON UPDATE NO ACTION`,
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
      `ALTER TABLE \`agents\` ADD CONSTRAINT \`FK_a57563ee206b60cfb2112d77ab7\` FOREIGN KEY (\`admin_id\`) REFERENCES \`admins\`(\`id\`) ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE \`agents\` ADD CONSTRAINT \`FK_66857f19a87ef0d7e1fd2634408\` FOREIGN KEY (\`avatar_image_file_id\`) REFERENCES \`files\`(\`id\`) ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE \`agents\` ADD CONSTRAINT \`FK_a4c6c8c9377ff58f4ee7ea184e7\` FOREIGN KEY (\`parent_agent_id\`) REFERENCES \`agents\`(\`id\`) ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE \`agents\` ADD CONSTRAINT \`FK_3416b1713108f5fc350337a6989\` FOREIGN KEY (\`member_id\`) REFERENCES \`members\`(\`id\`) ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE \`members\` ADD CONSTRAINT \`FK_ef57e09491c0d9ce7e26037cf88\` FOREIGN KEY (\`admin_id\`) REFERENCES \`admins\`(\`id\`) ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE \`members\` ADD CONSTRAINT \`FK_8d5b82a847d7c41f694c2809a07\` FOREIGN KEY (\`avatar_image_file_id\`) REFERENCES \`files\`(\`id\`) ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE \`order_costs\` ADD CONSTRAINT \`FK_34328bde5e635042a978e94a5fa\` FOREIGN KEY (\`admin_id\`) REFERENCES \`admins\`(\`id\`) ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE \`order_costs\` ADD CONSTRAINT \`FK_7aa99a30ce4628d444357472b36\` FOREIGN KEY (\`order_id\`) REFERENCES \`orders\`(\`id\`) ON DELETE NO ACTION ON UPDATE NO ACTION`,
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
      `ALTER TABLE \`group_users\` ADD CONSTRAINT \`FK_8dc5da265f8e875030ab5f7c636\` FOREIGN KEY (\`admin_id\`) REFERENCES \`admins\`(\`id\`) ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE \`group_user_users\` ADD CONSTRAINT \`FK_421274c386c24aa9b93f46723c0\` FOREIGN KEY (\`admin_id\`) REFERENCES \`admins\`(\`id\`) ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE \`group_user_users\` ADD CONSTRAINT \`FK_5e8809c0b6360b36939a2c1e8ca\` FOREIGN KEY (\`group_user_id\`) REFERENCES \`group_users\`(\`id\`) ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE \`group_user_users\` ADD CONSTRAINT \`FK_330897e927691d133590e1b2817\` FOREIGN KEY (\`user_id\`) REFERENCES \`users\`(\`id\`) ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE \`users\` ADD CONSTRAINT \`FK_4f0f50d9922a0ed51c214f5556b\` FOREIGN KEY (\`admin_id\`) REFERENCES \`admins\`(\`id\`) ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE \`users\` ADD CONSTRAINT \`FK_061b5b7deea3111c612ad67e7d8\` FOREIGN KEY (\`page_id\`) REFERENCES \`pages\`(\`id\`) ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE \`order_stripe_logs\` ADD CONSTRAINT \`FK_756fd631c1667e4c6a9550333b3\` FOREIGN KEY (\`admin_id\`) REFERENCES \`admins\`(\`id\`) ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE \`order_stripe_logs\` ADD CONSTRAINT \`FK_b0f151904f976854a5eb3498095\` FOREIGN KEY (\`order_id\`) REFERENCES \`orders\`(\`id\`) ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE \`user_mails\` ADD CONSTRAINT \`FK_025d5a9a5a7ddbbfde9a44cd9d7\` FOREIGN KEY (\`admin_id\`) REFERENCES \`admins\`(\`id\`) ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE \`user_mails\` DROP FOREIGN KEY \`FK_025d5a9a5a7ddbbfde9a44cd9d7\``,
    );
    await queryRunner.query(
      `ALTER TABLE \`order_stripe_logs\` DROP FOREIGN KEY \`FK_b0f151904f976854a5eb3498095\``,
    );
    await queryRunner.query(
      `ALTER TABLE \`order_stripe_logs\` DROP FOREIGN KEY \`FK_756fd631c1667e4c6a9550333b3\``,
    );
    await queryRunner.query(
      `ALTER TABLE \`users\` DROP FOREIGN KEY \`FK_061b5b7deea3111c612ad67e7d8\``,
    );
    await queryRunner.query(
      `ALTER TABLE \`users\` DROP FOREIGN KEY \`FK_4f0f50d9922a0ed51c214f5556b\``,
    );
    await queryRunner.query(
      `ALTER TABLE \`group_user_users\` DROP FOREIGN KEY \`FK_330897e927691d133590e1b2817\``,
    );
    await queryRunner.query(
      `ALTER TABLE \`group_user_users\` DROP FOREIGN KEY \`FK_5e8809c0b6360b36939a2c1e8ca\``,
    );
    await queryRunner.query(
      `ALTER TABLE \`group_user_users\` DROP FOREIGN KEY \`FK_421274c386c24aa9b93f46723c0\``,
    );
    await queryRunner.query(
      `ALTER TABLE \`group_users\` DROP FOREIGN KEY \`FK_8dc5da265f8e875030ab5f7c636\``,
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
      `ALTER TABLE \`order_costs\` DROP FOREIGN KEY \`FK_7aa99a30ce4628d444357472b36\``,
    );
    await queryRunner.query(
      `ALTER TABLE \`order_costs\` DROP FOREIGN KEY \`FK_34328bde5e635042a978e94a5fa\``,
    );
    await queryRunner.query(
      `ALTER TABLE \`members\` DROP FOREIGN KEY \`FK_8d5b82a847d7c41f694c2809a07\``,
    );
    await queryRunner.query(
      `ALTER TABLE \`members\` DROP FOREIGN KEY \`FK_ef57e09491c0d9ce7e26037cf88\``,
    );
    await queryRunner.query(
      `ALTER TABLE \`agents\` DROP FOREIGN KEY \`FK_3416b1713108f5fc350337a6989\``,
    );
    await queryRunner.query(
      `ALTER TABLE \`agents\` DROP FOREIGN KEY \`FK_a4c6c8c9377ff58f4ee7ea184e7\``,
    );
    await queryRunner.query(
      `ALTER TABLE \`agents\` DROP FOREIGN KEY \`FK_66857f19a87ef0d7e1fd2634408\``,
    );
    await queryRunner.query(
      `ALTER TABLE \`agents\` DROP FOREIGN KEY \`FK_a57563ee206b60cfb2112d77ab7\``,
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
      `ALTER TABLE \`item_variations\` DROP FOREIGN KEY \`FK_f1d732f36011c68be59ef332d56\``,
    );
    await queryRunner.query(
      `ALTER TABLE \`item_variations\` DROP FOREIGN KEY \`FK_efae4c32dfc1235b91ed4703d47\``,
    );
    await queryRunner.query(
      `ALTER TABLE \`item_variations\` DROP FOREIGN KEY \`FK_9b4bd9f341f834dfefb16826c02\``,
    );
    await queryRunner.query(
      `ALTER TABLE \`item_variation_profits\` DROP FOREIGN KEY \`FK_9b5d109303f9abf16c54db9cfc5\``,
    );
    await queryRunner.query(
      `ALTER TABLE \`item_variation_profits\` DROP FOREIGN KEY \`FK_f77c84678d6ed9b030d03ac5037\``,
    );
    await queryRunner.query(
      `ALTER TABLE \`item_variation_images\` DROP FOREIGN KEY \`FK_f7b157fa93b3c1a207976c7c6cc\``,
    );
    await queryRunner.query(
      `ALTER TABLE \`item_variation_images\` DROP FOREIGN KEY \`FK_3b71697e3338d1b4f0115f7c5fa\``,
    );
    await queryRunner.query(
      `ALTER TABLE \`item_variation_images\` DROP FOREIGN KEY \`FK_797e31be608f4231aa77849659c\``,
    );
    await queryRunner.query(
      `ALTER TABLE \`items\` DROP FOREIGN KEY \`FK_f6ace4864ad9d6eafbe613e643d\``,
    );
    await queryRunner.query(
      `ALTER TABLE \`item_user_voices\` DROP FOREIGN KEY \`FK_483eaec8a655ffa8de87565839b\``,
    );
    await queryRunner.query(
      `ALTER TABLE \`item_user_voices\` DROP FOREIGN KEY \`FK_1a49008d045e1e7c63dad4903f0\``,
    );
    await queryRunner.query(
      `ALTER TABLE \`order_items\` DROP FOREIGN KEY \`FK_468578057ce03619619bff8b58d\``,
    );
    await queryRunner.query(
      `ALTER TABLE \`order_items\` DROP FOREIGN KEY \`FK_b4f43ba07d1181da1c4345c70b1\``,
    );
    await queryRunner.query(
      `ALTER TABLE \`order_items\` DROP FOREIGN KEY \`FK_de591fd3dc04191ab115c03eab1\``,
    );
    await queryRunner.query(
      `ALTER TABLE \`order_items\` DROP FOREIGN KEY \`FK_145532db85752b29c57d2b7b1f1\``,
    );
    await queryRunner.query(
      `ALTER TABLE \`order_items\` DROP FOREIGN KEY \`FK_731ac08b2c62b045c7eb16b3caa\``,
    );
    await queryRunner.query(
      `ALTER TABLE \`order_item_variations\` DROP FOREIGN KEY \`FK_1805998feb3cdfc1c3b96c71502\``,
    );
    await queryRunner.query(
      `ALTER TABLE \`order_item_variations\` DROP FOREIGN KEY \`FK_11b50b9c98196accd160af6a73b\``,
    );
    await queryRunner.query(
      `ALTER TABLE \`order_item_variations\` DROP FOREIGN KEY \`FK_d54f418682f777d588b979c6ef8\``,
    );
    await queryRunner.query(
      `ALTER TABLE \`shipping_method_variations\` DROP FOREIGN KEY \`FK_6b52f1fbe45a7372c981b8b573b\``,
    );
    await queryRunner.query(
      `ALTER TABLE \`shipping_method_variations\` DROP FOREIGN KEY \`FK_49019b699050d9b1ea815b987ea\``,
    );
    await queryRunner.query(
      `ALTER TABLE \`shipping_methods\` DROP FOREIGN KEY \`FK_ce083975e5889f3455681eb6285\``,
    );
    await queryRunner.query(
      `ALTER TABLE \`item_statuses\` DROP FOREIGN KEY \`FK_0950adfc33538b86bae4eaab8e9\``,
    );
    await queryRunner.query(
      `ALTER TABLE \`item_statuses\` DROP FOREIGN KEY \`FK_41e6e5c93b8881029caca9d0c26\``,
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
      `ALTER TABLE \`item_option_values\` DROP FOREIGN KEY \`FK_979d960e2fb47471b2ce612ce35\``,
    );
    await queryRunner.query(
      `ALTER TABLE \`item_option_values\` DROP FOREIGN KEY \`FK_ab54f3756523718f60d761689a7\``,
    );
    await queryRunner.query(
      `ALTER TABLE \`item_options\` DROP FOREIGN KEY \`FK_b0cad458c2fd6092fee763dfef2\``,
    );
    await queryRunner.query(
      `ALTER TABLE \`item_options\` DROP FOREIGN KEY \`FK_f0bdceee817862789d05677ca21\``,
    );
    await queryRunner.query(
      `ALTER TABLE \`item_item_labels\` DROP FOREIGN KEY \`FK_6bf1cb07628fe84df1421e14899\``,
    );
    await queryRunner.query(
      `ALTER TABLE \`item_item_labels\` DROP FOREIGN KEY \`FK_41e0fa2c5332f1e3f804d0dd85a\``,
    );
    await queryRunner.query(
      `ALTER TABLE \`item_item_labels\` DROP FOREIGN KEY \`FK_b95c3f6433ebad9c48ccbfe191f\``,
    );
    await queryRunner.query(
      `ALTER TABLE \`item_labels\` DROP FOREIGN KEY \`FK_4bd682d4cfc99ffda1390d24342\``,
    );
    await queryRunner.query(
      `ALTER TABLE \`item_attributes\` DROP FOREIGN KEY \`FK_8d20677e9b0f76dc09ad3495d22\``,
    );
    await queryRunner.query(
      `ALTER TABLE \`item_attributes\` DROP FOREIGN KEY \`FK_30aebfbb2330c7332274fc38d2a\``,
    );
    await queryRunner.query(
      `ALTER TABLE \`item_attribute_values\` DROP FOREIGN KEY \`FK_7649ff191cd1f97af1c78f2b133\``,
    );
    await queryRunner.query(
      `ALTER TABLE \`item_attribute_values\` DROP FOREIGN KEY \`FK_96c259be9c83725c88312d7dc45\``,
    );
    await queryRunner.query(
      `ALTER TABLE \`item_variation_item_attribute_values\` DROP FOREIGN KEY \`FK_cf8c59e762456a1f4b14e97150f\``,
    );
    await queryRunner.query(
      `ALTER TABLE \`item_variation_item_attribute_values\` DROP FOREIGN KEY \`FK_5c426f3c1f387c0f31b77a3cda7\``,
    );
    await queryRunner.query(
      `ALTER TABLE \`item_variation_item_attribute_values\` DROP FOREIGN KEY \`FK_0de11d8a5fac52cf0325674705b\``,
    );
    await queryRunner.query(
      `ALTER TABLE \`item_categories\` DROP FOREIGN KEY \`FK_85aa6c4dd057e26e08b1d3919fd\``,
    );
    await queryRunner.query(
      `ALTER TABLE \`item_categories\` DROP FOREIGN KEY \`FK_a64b7fc80dae231bad4c54e00dd\``,
    );
    await queryRunner.query(
      `ALTER TABLE \`item_categories\` DROP FOREIGN KEY \`FK_37d92b90b25ca5e1738262561a9\``,
    );
    await queryRunner.query(
      `ALTER TABLE \`categories\` DROP FOREIGN KEY \`FK_fd4e24e1bebcb8907ef0feeed3f\``,
    );
    await queryRunner.query(
      `ALTER TABLE \`pages\` DROP FOREIGN KEY \`FK_4efee1a2f626d6259ceb441e7b7\``,
    );
    await queryRunner.query(
      `DROP INDEX \`IDX_4655559bcd920514e69893c25f\` ON \`master_admins\``,
    );
    await queryRunner.query(`DROP TABLE \`master_admins\``);
    await queryRunner.query(`DROP TABLE \`domains\``);
    await queryRunner.query(`DROP TABLE \`user_mails\``);
    await queryRunner.query(`DROP TABLE \`order_stripe_logs\``);
    await queryRunner.query(
      `DROP INDEX \`IDX_051db7d37d478a69a7432df147\` ON \`admins\``,
    );
    await queryRunner.query(`DROP TABLE \`admins\``);
    await queryRunner.query(`DROP TABLE \`users\``);
    await queryRunner.query(`DROP TABLE \`group_user_users\``);
    await queryRunner.query(`DROP TABLE \`group_users\``);
    await queryRunner.query(`DROP TABLE \`orders\``);
    await queryRunner.query(`DROP TABLE \`order_payments\``);
    await queryRunner.query(`DROP TABLE \`order_costs\``);
    await queryRunner.query(`DROP TABLE \`members\``);
    await queryRunner.query(`DROP TABLE \`files\``);
    await queryRunner.query(`DROP TABLE \`agents\``);
    await queryRunner.query(`DROP TABLE \`order_profits\``);
    await queryRunner.query(`DROP TABLE \`item_variations\``);
    await queryRunner.query(`DROP TABLE \`item_variation_profits\``);
    await queryRunner.query(`DROP TABLE \`item_variation_images\``);
    await queryRunner.query(`DROP TABLE \`items\``);
    await queryRunner.query(`DROP TABLE \`item_user_voices\``);
    await queryRunner.query(`DROP TABLE \`order_items\``);
    await queryRunner.query(`DROP TABLE \`order_item_variations\``);
    await queryRunner.query(`DROP TABLE \`shipping_method_variations\``);
    await queryRunner.query(`DROP TABLE \`shipping_methods\``);
    await queryRunner.query(`DROP TABLE \`item_statuses\``);
    await queryRunner.query(`DROP TABLE \`order_sales\``);
    await queryRunner.query(`DROP TABLE \`item_option_values\``);
    await queryRunner.query(`DROP TABLE \`item_options\``);
    await queryRunner.query(`DROP TABLE \`item_item_labels\``);
    await queryRunner.query(`DROP TABLE \`item_labels\``);
    await queryRunner.query(`DROP TABLE \`item_attributes\``);
    await queryRunner.query(`DROP TABLE \`item_attribute_values\``);
    await queryRunner.query(
      `DROP TABLE \`item_variation_item_attribute_values\``,
    );
    await queryRunner.query(`DROP TABLE \`item_categories\``);
    await queryRunner.query(`DROP TABLE \`categories\``);
    await queryRunner.query(`DROP TABLE \`pages\``);
  }
}
