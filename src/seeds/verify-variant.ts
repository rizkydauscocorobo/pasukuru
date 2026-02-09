
import { NestFactory } from '@nestjs/core';
import { AppModule } from '../app.module';
import { ItemService } from '../app/master/item/item.service';
import { CreateItemDto } from '../app/master/item/dto/create-item.dto';

async function bootstrap() {
    const app = await NestFactory.createApplicationContext(AppModule);
    const itemService = app.get(ItemService);

    const payload: CreateItemDto = {
        name: "Variant Test Product",
        sort_no: 1,
        cart_button_type_id: 1,
        is_quantity_displayed: true,
        is_stock_management: true,
        is_stopped: false,
        is_hidden: false,
        is_variation: true,
        is_subscription: false,
        is_available_installment: false,
        itemAttributes: [
            {
                name: "Size",
                itemAttributeValues: [
                    { name: "S" },
                    { name: "M" },
                    { name: "L" }
                ]
            },
            {
                name: "Color",
                itemAttributeValues: [
                    { name: "Red" },
                    { name: "Blue" }
                ]
            }
        ],
        itemVariations: [
            {
                name: "Medium Red",
                sku: "TEST-M-RED",
                price: 1000,
                attributeValues: [
                    { attributeName: "Size", valueName: "M" },
                    { attributeName: "Color", valueName: "Red" }
                ]
            },
            {
                name: "Large Blue",
                sku: "TEST-L-BLUE",
                price: 1500,
                attributeValues: [
                    { attributeName: "Size", valueName: "L" },
                    { attributeName: "Color", valueName: "Blue" }
                ]
            }
        ]
    };

    try {
        console.log('Creating item with variations...');
        const result = await itemService.create(payload, 4); // adminId 4
        console.log('Item created ID:', result.id);
        console.log('Variations count:', result.itemVariations.length);
        result.itemVariations.forEach(v => {
            console.log(`Variation: ${v.name}, SKU: ${v.sku}, Price: ${v.price}`);
            console.log('Attributes:', JSON.stringify(v.itemVariationItemAttributeValues));
        });
    } catch (e) {
        console.error('Error:', e);
    } finally {
        await app.close();
    }
}
bootstrap();
