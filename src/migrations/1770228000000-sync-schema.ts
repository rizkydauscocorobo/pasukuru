import { MigrationInterface, QueryRunner } from "typeorm";

export class SyncSchema1770228000000 implements MigrationInterface {
    name = 'SyncSchema1770228000000'

    public async up(queryRunner: QueryRunner): Promise<void> {
        // Create Attribute table
        await queryRunner.query(`CREATE TABLE IF NOT EXISTS \`attributes\` (\`id\` int NOT NULL AUTO_INCREMENT, \`admin_id\` int NOT NULL COMMENT 'Admin ID', \`name\` varchar(255) NOT NULL COMMENT 'Attribute Name', \`is_enabled\` tinyint NOT NULL DEFAULT 1 COMMENT 'Enabled Flag', \`created_at\` datetime(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6), \`updated_at\` datetime(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6), \`deleted_at\` datetime(6) NULL, PRIMARY KEY (\`id\`)) ENGINE=InnoDB`);

        // Add SKU to ItemVariation if not exists (using safe add)
        try {
            await queryRunner.query(`ALTER TABLE \`item_variations\` ADD \`sku\` varchar(255) NULL COMMENT 'Stock Keeping Unit'`);
        } catch (e) {
            // Ignore if exists
        }

        // Add attribute_id to ItemAttribute
        try {
            await queryRunner.query(`ALTER TABLE \`item_attributes\` ADD \`attribute_id\` int NULL COMMENT 'Attribute Master ID'`);
            await queryRunner.query(`ALTER TABLE \`item_attributes\` ADD CONSTRAINT \`FK_item_attribute_attribute\` FOREIGN KEY (\`attribute_id\`) REFERENCES \`attributes\`(\`id\`) ON DELETE NO ACTION ON UPDATE NO ACTION`);
        } catch (e) {
            // Ignore if exists
        }

        // Add FK for Attribute -> Admin
        try {
            await queryRunner.query(`ALTER TABLE \`attributes\` ADD CONSTRAINT \`FK_attribute_admin\` FOREIGN KEY (\`admin_id\`) REFERENCES \`admins\`(\`id\`) ON DELETE NO ACTION ON UPDATE NO ACTION`);
        } catch (e) {
            // Ignore
        }
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        // Irrelevant for forward fix
    }
}
