
import { Test } from "@nestjs/testing";
import { INestApplication } from "@nestjs/common";
import request from "supertest";

import { AppModule } from "../src/app.module.js";

describe("Meetup API (e2e)", () => {
  let app: INestApplication;

  beforeAll(async () => {
    // RU: Создаём тестовое приложение.
    // DE: Erstellt die Testanwendung.
    const moduleRef = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleRef.createNestApplication();
    await app.init();
  });

  afterAll(async () => {
    // RU: Закрываем приложение после тестов.
    // DE: Schließt die Anwendung nach den Tests.
    await app.close();
  });

  it("GET /health returns API status", async () => {
    // RU: Проверяем HTTP-ответ endpoint.
    // DE: Prüft die HTTP-Antwort des Endpunkts.
    await request(app.getHttpServer())
        .get("/health")
        .expect(200)
        .expect({
          status: "ok",
          service: "meetup-api",
        });
  });
});
