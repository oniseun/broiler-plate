import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication, ValidationPipe } from '@nestjs/common';
import * as request from 'supertest';
import { AppModule } from './../src/app.module';
import { CreateQuestionnaireDto } from './../src/questionnaire/dto/create-questionnaire.dto';

describe('Questionnaire API (e2e)', () => {
  let app: INestApplication;

  beforeAll(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleFixture.createNestApplication();
    app.useGlobalPipes(
      new ValidationPipe({
        whitelist: true,
        forbidNonWhitelisted: true,
        transform: true,
      }),
    );
    await app.init();
  });

  afterAll(async () => {
    await app.close();
  });

  const validPayload = (): CreateQuestionnaireDto => ({
    fullName: 'Alex Rivera',
    email: 'alex@example.com',
    phone: '+1 415 555 0100',
    country: 'United States',
    employmentType: 'full-time',
    department: 'Engineering',
    seniority: 'mid',
    workArrangement: 'hybrid',
    preferredContact: 'email',
    availabilityDate: '2026-06-01',
    newsletter: true,
    notes: 'Ready to start.',
  });

  it('POST /questionnaires — creates a row', () => {
    return request(app.getHttpServer())
      .post('/questionnaires')
      .send(validPayload())
      .expect(201)
      .expect((res) => {
        expect(res.body.id).toBeDefined();
        expect(res.body.email).toBe('alex@example.com');
      });
  });

  it('POST /questionnaires — rejects empty body', () => {
    return request(app.getHttpServer())
      .post('/questionnaires')
      .send({})
      .expect(400);
  });

  it('GET /questionnaires — returns an array', () => {
    return request(app.getHttpServer())
      .get('/questionnaires')
      .expect(200)
      .expect((res) => {
        expect(Array.isArray(res.body)).toBe(true);
      });
  });
});
