import { DataSource } from 'typeorm';
import { config as dotenvConfig } from 'dotenv';
import * as bcrypt from 'bcrypt';
import { Admin } from '../app/auth/entities/admin.entity';
import { User } from '../app/auth/entities/user.entity';
import { Category } from '../app/master/category/entities/category.entity';
import { Item } from '../app/master/item/entities/item.entity';
import { ItemCategory } from '../app/master/item/entities/item-category.entity';

// Force development environment if not set
process.env.NODE_ENV = process.env.NODE_ENV || 'development';
dotenvConfig({ path: `.env.${process.env.NODE_ENV}` });

async function seed() {
    const dataSource = new DataSource({
        type: process.env.DB_CONNECTION as any || 'mysql',
        host: process.env.DB_HOST,
        port: Number(process.env.DB_PORT),
        username: process.env.DB_USER,
        password: process.env.DB_PASSWORD,
        database: process.env.DB_DATABASE,
        entities: ['src/**/*.entity.ts'],
        synchronize: false, // Don't auto synchronize, rely on migrations or existing schema
    });

    try {
        await dataSource.initialize();
        console.log('Data Source has been initialized!');

        const adminRepo = dataSource.getRepository(Admin);
        const userRepo = dataSource.getRepository(User);
        const categoryRepo = dataSource.getRepository(Category);
        const itemRepo = dataSource.getRepository(Item);
        const itemCategoryRepo = dataSource.getRepository(ItemCategory);

        // 1. Create Admin
        const adminEmail = 'admin@example.com';
        let admin = await adminRepo.findOneBy({ email: adminEmail });

        if (!admin) {
            console.log('Creating Admin...');
            const hashedPassword = await bcrypt.hash('password123', 10);

            admin = adminRepo.create({
                email: adminEmail,
                password: hashedPassword,
                businessName: 'Example Business',
                businessAddress: '123 Test St, Tokyo',
                sellingType: 'NEW GOODS',
                representativeName: 'Admin User',
                contactEmail: 'contact@example.com',
                contactPhoneNumber: '090-1234-5678',
                isEnabled: true,
                isSetupCompleted: true,
                setupStatus: 1,
            });

            await adminRepo.save(admin);
            console.log(`Admin created with ID: ${admin.id}`);
        } else {
            console.log(`Admin ${adminEmail} already exists. Using existing ID: ${admin.id}`);
        }

        // 2. Create Category
        const categoryName = 'Test Category';
        let category = await categoryRepo.findOneBy({
            name: categoryName,
            adminId: admin.id
        });

        if (!category) {
            console.log('Creating Category...');
            category = categoryRepo.create({
                name: categoryName,
                sortNo: 1,
                isEnabled: true,
                adminId: admin.id
            });
            await categoryRepo.save(category);
            console.log(`Category created with ID: ${category.id}`);
        } else {
            console.log(`Category already exists with ID: ${category.id}`);
        }

        // 3. Create Item
        const itemName = 'Test Item';
        let item = await itemRepo.findOneBy({
            name: itemName,
            adminId: admin.id
        });

        if (!item) {
            console.log('Creating Item...');
            item = itemRepo.create({
                name: itemName,
                adminId: admin.id,
                sort_no: 1,
                cart_button_type_id: 1,
                is_quantity_displayed: true,
                is_stock_management: false,
                is_stopped: false,
                is_hidden: false,
                is_variation: false,
                is_subscription: false,
                is_available_installment: false,
            });
            await itemRepo.save(item);
            console.log(`Item created with ID: ${item.id}`);

            // Link Item to Category
            const itemCategory = itemCategoryRepo.create({
                itemId: item.id,
                categoryId: category.id,
                adminId: admin.id
            });
            await itemCategoryRepo.save(itemCategory);
            console.log(`Item linked to Category`);

        } else {
            console.log(`Item already exists with ID: ${item.id}`);
        }

        // 4. Create User
        const userEmail = 'user@example.com';
        let user = await userRepo.findOneBy({ email: userEmail });

        if (!user) {
            console.log('Creating User...');
            const hashedPassword = await bcrypt.hash('password123', 10);
            user = userRepo.create({
                email: userEmail,
                password: hashedPassword,
                name: 'Test User',
                adminId: admin.id,
                isEnabled: true,
            });
            await userRepo.save(user);
            console.log(`User created with ID: ${user.id}`);
        } else {
            console.log(`User already exists with ID: ${user.id}`);
        }

        console.log('Seeding completed successfully.');

    } catch (error) {
        console.error('Error during seeding:', error);
    } finally {
        await dataSource.destroy();
    }
}

seed();
