import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { QuestionnaireService } from './questionnaire.service';
import { Questionnaire } from './entities/questionnaire.entity';
import { CreateQuestionnaireDto } from './dto/create-questionnaire.dto';

describe('QuestionnaireService', () => {
  let service: QuestionnaireService;
  let repository: Repository<Questionnaire>;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        QuestionnaireService,
        {
          provide: getRepositoryToken(Questionnaire),
          useClass: Repository,
        },
      ],
    }).compile();

    service = module.get<QuestionnaireService>(QuestionnaireService);
    repository = module.get<Repository<Questionnaire>>(
      getRepositoryToken(Questionnaire),
    );
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  it('should create and normalize fields', async () => {
    const dto: CreateQuestionnaireDto = {
      fullName: '  Alex Rivera  ',
      email: 'Alex@Example.COM ',
      phone: '  +1 415 555 0100  ',
      country: 'Canada',
      employmentType: 'contract',
      department: 'Design',
      seniority: 'senior',
      workArrangement: 'remote',
      preferredContact: 'slack',
      availabilityDate: '2026-07-15',
      newsletter: false,
      notes: '  Portfolio on request.  ',
    };

    const saved: Questionnaire = {
      id: 'uuid',
      fullName: 'Alex Rivera',
      email: 'alex@example.com',
      phone: '+1 415 555 0100',
      country: 'Canada',
      employmentType: 'contract',
      department: 'Design',
      seniority: 'senior',
      workArrangement: 'remote',
      preferredContact: 'slack',
      availabilityDate: '2026-07-15',
      newsletter: false,
      notes: 'Portfolio on request.',
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    jest.spyOn(repository, 'create').mockReturnValue(saved as any);
    jest.spyOn(repository, 'save').mockResolvedValue(saved as any);

    const result = await service.create(dto);
    expect(result).toEqual(saved);
    expect(repository.save).toHaveBeenCalled();
  });

  it('should return list rows', async () => {
    const rows: Questionnaire[] = [
      {
        id: 'a',
        fullName: 'Alex Rivera',
        email: 'alex@example.com',
        phone: null,
        country: 'United States',
        employmentType: 'full-time',
        department: 'Engineering',
        seniority: 'junior',
        workArrangement: 'onsite',
        preferredContact: 'phone',
        availabilityDate: '2026-08-01',
        newsletter: true,
        notes: null,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
    ];

    jest.spyOn(repository, 'find').mockResolvedValue(rows);

    const result = await service.findAll();
    expect(result).toHaveLength(1);
    expect(result[0].fullName).toBe('Alex Rivera');
    expect(result[0].availabilityDate).toBe('2026-08-01');
  });
});
