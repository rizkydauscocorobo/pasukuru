import { MigrationInterface, QueryRunner } from 'typeorm';

export class AlterAgentProfit1766585396932 implements MigrationInterface {
  name = 'AlterAgentProfit1766585396932';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE \`agent_profits\` ADD \`remark\` text NULL`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE \`agent_profits\` DROP COLUMN \`remark\``,
    );
  }
}
