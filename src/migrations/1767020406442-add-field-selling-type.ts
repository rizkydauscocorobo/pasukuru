import { MigrationInterface, QueryRunner } from 'typeorm';

export class AddFieldSellingType1767020406442 implements MigrationInterface {
  name = 'AddFieldSellingType1767020406442';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE \`admins\` ADD \`sellingType\` varchar(255) NULL COMMENT 'Selling type'`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE \`admins\` DROP COLUMN \`sellingType\``,
    );
  }
}
