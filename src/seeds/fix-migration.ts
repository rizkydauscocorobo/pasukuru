import { DataSource } from 'typeorm';
import { config as dotenvConfig } from 'dotenv';

process.env.NODE_ENV = process.env.NODE_ENV || 'development';
dotenvConfig({ path: `.env.${process.env.NODE_ENV}` });

async function fix() {
    const dataSource = new DataSource({
        type: process.env.DB_CONNECTION as any || 'mysql',
        host: process.env.DB_HOST,
        port: Number(process.env.DB_PORT),
        username: process.env.DB_USER,
        password: process.env.DB_PASSWORD,
        database: process.env.DB_DATABASE,
        synchronize: false,
    });

    try {
        await dataSource.initialize();
        console.log('Deleting migration entry...');
        await dataSource.query("DELETE FROM migrations WHERE name = 'AlterAdmin1769096328284'");
        console.log('Deleted. Now verifying...');
        const result = await dataSource.query("SELECT * FROM migrations WHERE name = 'AlterAdmin1769096328284'");
        console.log('Remaining entries:', result.length);
    } catch (e) {
        console.error(e);
    } finally {
        await dataSource.destroy();
    }
}

fix();
