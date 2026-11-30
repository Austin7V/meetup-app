
import "reflect-metadata";
import "dotenv/config";

import { DataSource } from "typeorm";
import { User } from "../users/user.entity.js";
import { AuthIdentity } from "../auth/entities/auth-identity.entity.js";

// RU: Настройки подключения TypeORM CLI к PostgreSQL.
// DE: Verbindungskonfiguration für TypeORM CLI und PostgreSQL.
export default new DataSource({
    type: "postgres",
    host: process.env.DB_HOST ?? "127.0.0.1",
    port: Number(process.env.DB_PORT ?? 5434),
    username: process.env.DB_USERNAME,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_DATABASE,

    entities: [User, AuthIdentity],
    migrations: ["src/database/migrations/*.ts"],

    // RU: Только миграции могут изменять структуру БД.
    // DE: Nur Migrationen dürfen das Datenbankschema ändern.
    synchronize: false,
});
