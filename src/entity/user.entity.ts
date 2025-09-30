import { Column, Entity, PrimaryGeneratedColumn } from "typeorm";

@Entity('user')
export class User{
    @PrimaryGeneratedColumn()
    id: number;

    @Column()
    userAccount : string;

    @Column()
    userPassword: string;

    @Column()
    userName: string;

    @Column()
    userAvatar: string;

    @Column()
    userProfile: string;

    @Column()
    userRole: string;

    @Column()
    editTime: string;

    @Column()
    updateTime: string;

    @Column()
    isDelete: number

}