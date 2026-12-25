import { INestApplication } from '@nestjs/common';
import { Test } from '@nestjs/testing';
import request from 'supertest';
import { AppModule } from '../src/app.module';
import { PrismaService } from '../src/prisma/prisma.service';

// Ce test n'a pas besoin de PostgreSQL : PrismaService est simulé.
describe('Squelette (e2e)', () => {
  let app: INestApplication;
  const prismaMock = { $connect: jest.fn(), $disconnect: jest.fn(), $runCommandRaw: jest.fn() };

  beforeAll(async () => {
    const moduleRef = await Test.createTestingModule({ imports: [AppModule] })
      .overrideProvider(PrismaService)
      .useValue(prismaMock)
      .compile();
    app = moduleRef.createNestApplication();
    await app.init();
  });

  afterAll(async () => {
    await app.close();
  });

  it('GET /health répond 200 quand la base répond', async () => {
    prismaMock.$runCommandRaw.mockResolvedValue([{ '?column?': 1 }]);
    const res = await request(app.getHttpServer()).get('/health').expect(200);
    expect(res.body).toEqual({ status: 'ok', database: 'up' });
  });

  it('GET /health répond 503 quand la base est injoignable', async () => {
    prismaMock.$runCommandRaw.mockRejectedValue(new Error('connexion refusée'));
    await request(app.getHttpServer()).get('/health').expect(503);
  });
});
