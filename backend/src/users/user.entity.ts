
import {
    Column,
    CreateDateColumn,
    Entity,
    PrimaryGeneratedColumn,
    UpdateDateColumn,
} from "typeorm";

export enum UserStatus {
    ACTIVE = "active",
    BLOCKED = "blocked",
    DELETED = "deleted",
}

@Entity({ name: "users" })
export class User {
    // RU: Внутренний уникальный идентификатор пользователя.
    // DE: Interne eindeutige Benutzer-ID.
    @PrimaryGeneratedColumn("uuid")
    id!: string;

    // RU: Статус аккаунта.
    // DE: Status des Benutzerkontos.
    @Column({
        name: "status",
        type: "varchar",
        length: 20,
        default: UserStatus.ACTIVE,
    })
    status!: UserStatus;

    // RU: Дата регистрации.
    // DE: Registrierungsdatum.
    @CreateDateColumn({
        name: "created_at",
        type: "timestamptz",
    })
    createdAt!: Date;

    // RU: Дата последнего изменения.
    // DE: Datum der letzten Änderung.
    @UpdateDateColumn({
        name: "updated_at",
        type: "timestamptz",
    })
    updatedAt!: Date;
}
