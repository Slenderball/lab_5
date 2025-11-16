import {
  Entity,
  Column,
  PrimaryGeneratedColumn,
  OneToMany,
} from 'typeorm';
import { Ticket } from './Ticket.entity'; // Змінено шлях імпорту, якщо це необхідно

// Enum для статі (gender_enum)
export enum Gender {
  MALE = 'male',
  FEMALE = 'female',
  OTHER = 'other',
}

@Entity('user_data')
export class User {
  @PrimaryGeneratedColumn({ name: 'user_id' })
  id: number;

  @Column()
  name: string;

  @Column()
  surname: string;

  @Column({ type: 'date', name: 'date_of_birth' })
  dateOfBirth: Date;

  @Column({ type: 'enum', enum: Gender, nullable: true })
  sex: Gender;

  @Column({ unique: true })
  email: string;

  @Column({ unique: true })
  phone: string;

  @Column({ default: false })
  confirmed: boolean;

  @Column({ default: 0 })
  bonuses: number;

  @OneToMany(() => Ticket, (ticket) => ticket.user)
  tickets: Ticket[];
}