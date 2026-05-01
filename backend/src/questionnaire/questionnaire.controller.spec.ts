import { createMock } from '@golevelup/ts-jest';
import { QuestionnaireController } from './questionnaire.controller';
import { QuestionnaireService } from './questionnaire.service';
import { CreateQuestionnaireDto } from './dto/create-questionnaire.dto';

describe('QuestionnaireController', () => {
  let controller: QuestionnaireController;
  let service: QuestionnaireService;

  beforeEach(() => {
    service = createMock<QuestionnaireService>();
    controller = new QuestionnaireController(service);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  it('should create an entry', async () => {
    const dto: CreateQuestionnaireDto = {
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
      notes: 'Excited to contribute.',
    };

    const saved = {
      id: 'uuid',
      ...dto,
      phone: dto.phone,
      notes: dto.notes,
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    (service.create as jest.Mock).mockResolvedValue(saved);

    expect(await controller.create(dto)).toEqual(saved);
    expect(service.create).toHaveBeenCalledWith(dto);
  });

  it('should list entries', async () => {
    const list = [];
    (service.findAll as jest.Mock).mockResolvedValue(list);

    expect(await controller.findAll()).toEqual(list);
    expect(service.findAll).toHaveBeenCalled();
  });
});
