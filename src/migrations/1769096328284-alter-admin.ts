import { MigrationInterface, QueryRunner } from "typeorm";

export class AlterAdmin1769096328284 implements MigrationInterface {
    name = 'AlterAdmin1769096328284'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE \`admins\` ADD \`setup_status\` int NOT NULL COMMENT 'Setup status' DEFAULT '1'`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE \`admins\` DROP COLUMN \`setup_status\``);
    }

}
