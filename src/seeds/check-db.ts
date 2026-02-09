import { DataSource } from 'typeorm';
import { config as dotenvConfig } from 'dotenv';

process.env.NODE_ENV = process.env.NODE_ENV || 'development';
dotenvConfig({ path: `.env.${process.env.NODE_ENV}` });

async function check() {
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
        const runner = dataSource.createQueryRunner();
        const columns = await runner.query("SHOW COLUMNS FROM admins");
        console.table(columns);
    } catch (e) {
        console.error(e);
    } finally {
        await dataSource.destroy();
    }
}

check();
