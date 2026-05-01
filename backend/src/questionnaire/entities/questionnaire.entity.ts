import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
} from 'typeorm';

@Entity({ name: 'questionnaires' })
export class Questionnaire {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ length: 120 })
  fullName: string;

  @Column({ length: 255 })
  email: string;

  @Column({ length: 32, nullable: true })
  phone: string | null;

  @Column({ length: 64 })
  country: string;

  @Column({ length: 32 })
  employmentType: string;

  @Column({ length: 64 })
  department: string;

  @Column({ length: 16 })
  seniority: string;

  @Column({ length: 16 })
  workArrangement: string;

  @Column({ length: 16 })
  preferredContact: string;

  /** Stored as YYYY-MM-DD (avoids driver timezone quirks). */
  @Column({ length: 10 })
  availabilityDate: string;

  @Column({ type: 'boolean', default: false })
  newsletter: boolean;

  @Column({ type: 'text', nullable: true })
  notes: string | null;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
