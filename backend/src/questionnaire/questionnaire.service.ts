import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Questionnaire } from './entities/questionnaire.entity';
import { CreateQuestionnaireDto } from './dto/create-questionnaire.dto';
import { QuestionnaireListDto } from './dto/questionnaire-list.dto';

@Injectable()
export class QuestionnaireService {
  constructor(
    @InjectRepository(Questionnaire)
    private readonly questionnaireRepository: Repository<Questionnaire>,
  ) {}

  async create(dto: CreateQuestionnaireDto): Promise<Questionnaire> {
    const row = this.questionnaireRepository.create({
      fullName: dto.fullName.trim(),
      email: dto.email.trim().toLowerCase(),
      phone: dto.phone?.trim() || null,
      country: dto.country,
      employmentType: dto.employmentType,
      department: dto.department,
      seniority: dto.seniority,
      workArrangement: dto.workArrangement,
      preferredContact: dto.preferredContact,
      availabilityDate: dto.availabilityDate.slice(0, 10),
      newsletter: dto.newsletter,
      notes: dto.notes?.trim() || null,
    });
    return this.questionnaireRepository.save(row);
  }

  async findAll(): Promise<QuestionnaireListDto[]> {
    const rows = await this.questionnaireRepository.find({
      order: { createdAt: 'DESC' },
    });
    return rows.map((q) => ({
      id: q.id,
      fullName: q.fullName,
      email: q.email,
      phone: q.phone,
      country: q.country,
      employmentType: q.employmentType,
      department: q.department,
      seniority: q.seniority,
      workArrangement: q.workArrangement,
      preferredContact: q.preferredContact,
      availabilityDate: q.availabilityDate,
      newsletter: q.newsletter,
      notes: q.notes,
      createdAt: q.createdAt,
      updatedAt: q.updatedAt,
    }));
  }
}
