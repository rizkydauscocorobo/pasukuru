import { MigrationInterface, QueryRunner } from 'typeorm';

export class AlterItemVariationImage1766592063870
  implements MigrationInterface
{
  name = 'AlterItemVariationImage1766592063870';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE \`item_variation_images\` ADD \`sort_no\` int NOT NULL COMMENT 'Sort No' DEFAULT '0'`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE \`item_variation_images\` DROP COLUMN \`sort_no\``,
    );
  }
}
