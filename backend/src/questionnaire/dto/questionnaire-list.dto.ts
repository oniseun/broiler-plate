import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class QuestionnaireListDto {
  @ApiProperty()
  id: string;

  @ApiProperty()
  fullName: string;

  @ApiProperty()
  email: string;

  @ApiProperty({ nullable: true })
  phone: string | null;

  @ApiProperty()
  country: string;

  @ApiProperty()
  employmentType: string;

  @ApiProperty()
  department: string;

  @ApiProperty()
  seniority: string;

  @ApiProperty()
  workArrangement: string;

  @ApiProperty()
  preferredContact: string;

  @ApiProperty()
  availabilityDate: string;

  @ApiProperty()
  newsletter: boolean;

  @ApiPropertyOptional()
  notes?: string | null;

  @ApiProperty()
  createdAt: Date;

  @ApiProperty()
  updatedAt: Date;
}
