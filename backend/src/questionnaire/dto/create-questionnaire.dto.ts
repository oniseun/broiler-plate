import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import {
  IsBoolean,
  IsDateString,
  IsEmail,
  IsIn,
  IsNotEmpty,
  IsOptional,
  IsString,
  MaxLength,
  MinLength,
} from 'class-validator';

/** Allowed values — keep in sync with the React form options. */
export const QUESTIONNAIRE_OPTIONS = {
  countries: [
    'United States',
    'United Kingdom',
    'Canada',
    'Germany',
    'France',
    'Other',
  ],
  employmentTypes: ['full-time', 'part-time', 'contract', 'internship'],
  departments: ['Engineering', 'Design', 'Product', 'Operations', 'People'],
  seniorityLevels: ['junior', 'mid', 'senior'],
  workArrangements: ['remote', 'hybrid', 'onsite'],
  contactMethods: ['email', 'phone', 'slack'],
} as const;

export class CreateQuestionnaireDto {
  @ApiProperty({ example: 'Alex Rivera' })
  @IsString()
  @IsNotEmpty({ message: 'Full name is required' })
  @MinLength(2)
  @MaxLength(120)
  fullName: string;

  @ApiProperty({ example: 'alex@example.com' })
  @IsEmail({}, { message: 'Enter a valid email' })
  email: string;

  @ApiPropertyOptional({ example: '+1 415 555 0100' })
  @IsOptional()
  @IsString()
  @MaxLength(32)
  phone?: string;

  @ApiProperty({ enum: QUESTIONNAIRE_OPTIONS.countries })
  @IsIn(QUESTIONNAIRE_OPTIONS.countries, { message: 'Select a country' })
  country: string;

  @ApiProperty({ enum: QUESTIONNAIRE_OPTIONS.employmentTypes })
  @IsIn(QUESTIONNAIRE_OPTIONS.employmentTypes, {
    message: 'Select employment type',
  })
  employmentType: string;

  @ApiProperty({ enum: QUESTIONNAIRE_OPTIONS.departments })
  @IsIn(QUESTIONNAIRE_OPTIONS.departments, { message: 'Select a department' })
  department: string;

  @ApiProperty({ enum: QUESTIONNAIRE_OPTIONS.seniorityLevels })
  @IsIn(QUESTIONNAIRE_OPTIONS.seniorityLevels, { message: 'Select seniority' })
  seniority: string;

  @ApiProperty({ enum: QUESTIONNAIRE_OPTIONS.workArrangements })
  @IsIn(QUESTIONNAIRE_OPTIONS.workArrangements, {
    message: 'Select work arrangement',
  })
  workArrangement: string;

  @ApiProperty({ enum: QUESTIONNAIRE_OPTIONS.contactMethods })
  @IsIn(QUESTIONNAIRE_OPTIONS.contactMethods, {
    message: 'Select preferred contact',
  })
  preferredContact: string;

  @ApiProperty({ example: '2026-06-01' })
  @IsDateString({}, { message: 'Pick an availability date' })
  availabilityDate: string;

  @ApiProperty({ example: true })
  @IsBoolean()
  newsletter: boolean;

  @ApiPropertyOptional({ example: 'Relocating from Austin in Q3.' })
  @IsOptional()
  @IsString()
  @MaxLength(2000)
  notes?: string;
}
