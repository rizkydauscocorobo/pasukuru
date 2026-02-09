// import { Admin } from 'src/app/auth/entities/admin.entity';
import {
    Entity,
    PrimaryGeneratedColumn,
    Column,
    CreateDateColumn,
    UpdateDateColumn,
    DeleteDateColumn,
    ManyToOne,
    JoinColumn,
    OneToMany,
} from 'typeorm';
import { ItemAttribute } from '../../item/entities/item-attribute.entity';
import { Admin } from 'src/app/auth/entities/admin.entity';
// import { Admin } from '../../auth/entities/admin.entity';
// import { ItemAttribute } from '../item/entities/item-attribute.entity';

@Entity('attributes')
export class Attribute {
    @PrimaryGeneratedColumn()
    id: number;

    @Column({ name: 'admin_id', comment: 'Admin ID' })
    adminId: number;

    @Column({ length: 255, comment: 'Attribute Name' })
    name: string;

    @Column({ type: 'boolean', default: true, comment: 'Enabled Flag' })
    is_enabled: boolean;

    @CreateDateColumn({ name: 'created_at' })
    createdAt: Date;

    @UpdateDateColumn({ name: 'updated_at' })
    updatedAt: Date;

    @DeleteDateColumn({ name: 'deleted_at' })
    deletedAt: Date;

    // Relations
    @ManyToOne(() => Admin, (admin) => admin.attributes)
    @JoinColumn({ name: 'admin_id' })
    admin: Admin;

    @OneToMany(() => ItemAttribute, (itemAttribute) => itemAttribute.attribute)
    itemAttributes: ItemAttribute[];
}
