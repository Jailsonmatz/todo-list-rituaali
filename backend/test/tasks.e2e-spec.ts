import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication } from '@nestjs/common';
const request = require('supertest');
import { AppModule } from './../src/app.module';

describe('Tasks (e2e)', () => {
  let app: INestApplication;

  beforeEach(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleFixture.createNestApplication();
    await app.init();
  });

  afterEach(async () => {
    await app.close();
  });

  it('/tasks (POST) and (GET)', async () => {
    // Create task
    const createRes = await request(app.getHttpServer())
      .post('/tasks')
      .send({ title: 'E2E Task' })
      .expect(201);

    expect(createRes.body).toHaveProperty('title', 'E2E Task');

    // Get tasks
    const getRes = await request(app.getHttpServer())
      .get('/tasks')
      .expect(200);

    expect(Array.isArray(getRes.body)).toBe(true);
    expect(getRes.body.length).toBeGreaterThan(0);
    expect(getRes.body[0].title).toBe('E2E Task');
  });
});