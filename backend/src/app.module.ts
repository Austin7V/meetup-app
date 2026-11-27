
import { Module } from "@nestjs/common";
import { ConfigModule, ConfigService } from "@nestjs/config";
import { TypeOrmModule } from "@nestjs/typeorm";
import { createObserveModule } from "@nestjs/observe";

import { AppController } from "./app.controller.js";
import { AppService } from "./app.service.js";
import { User } from "./users/user.entity.js";
import { AuthIdentity } from "./auth/entities/auth-identity.entity.js";

export const { ObserveModule, ObserveInstrument } = createObserveModule();

@Module({
  imports: [
    // RU: Загружаем настройки из .env.
    // DE: Lädt die Konfiguration aus der .env-Datei.
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: ".env",
    }),

    // RU: Подключаем PostgreSQL через TypeORM.
    // DE: Verbindet PostgreSQL über TypeORM.
    TypeOrmModule.forRootAsync({
      inject: [ConfigService],
      useFactory: (config: ConfigService) => ({
        type: "postgres" as const,
        host: config.getOrThrow<string>("DB_HOST"),
        port: Number(config.getOrThrow<string>("DB_PORT")),
        username: config.getOrThrow<string>("DB_USERNAME"),
        password: config.getOrThrow<string>("DB_PASSWORD"),
        database: config.getOrThrow<string>("DB_DATABASE"),

        // RU: Пока сущностей нет — добавим их позже.
        // DE: Entities werden später hinzugefügt.
        entities: [User, AuthIdentity],

        // RU: Структуру базы меняем только через миграции.
        // DE: Datenbankschema wird nur über Migrationen geändert.
        synchronize: false,
        migrationsRun: false,
      }),
    }),

    // RU: Сохраняем существующий модуль мониторинга.
    // DE: Behält das vorhandene Monitoring-Modul bei.
    ObserveModule.forRoot({
      appKey: process.env.OBSERVE_APP_KEY ?? "YOUR_APP_KEY",
      appSecret: process.env.OBSERVE_APP_SECRET ?? "YOUR_APP_SECRET",
      serviceId: "backend",
    }),
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
