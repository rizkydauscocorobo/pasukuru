import { MigrationInterface, QueryRunner } from 'typeorm';

export class AddFieldAdminTable1767019226581 implements MigrationInterface {
  name = 'AddFieldAdminTable1767019226581';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE \`admins\` ADD \`is_setup_completed\` tinyint NOT NULL COMMENT 'Setup completed flag' DEFAULT 0`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE \`admins\` DROP COLUMN \`is_setup_completed\``,
    );
  }
}
