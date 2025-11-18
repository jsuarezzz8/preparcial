/* eslint-disable prettier/prettier */
import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, ManyToMany } from 'typeorm';
import { RolEntity } from '../../rol/rol.entity/rol.entity';
@Entity('user')
export class UserEntity {
    @PrimaryGeneratedColumn('uuid')
    id: string;

    @Column()
    email: string;

    @Column()
    password: string;

    @Column()
    name: string;

    @Column()
    phone: string;

    @Column()
    is_active: boolean;

    @CreateDateColumn({ name: 'created_at' })
    created_at: Date;

    @ManyToMany(() => RolEntity, rol => rol.users)
    roles: RolEntity[];

}
