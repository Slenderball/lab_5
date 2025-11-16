import {
  Entity,
  Column,
  PrimaryGeneratedColumn,
  ManyToOne,
  JoinColumn,
} from 'typeorm';
import { User } from './User.entity';

export enum TicketStatus {
  NEW = 'new',
  USED = 'used',
  REFUNDED = 'refunded',
}

@Entity('ticket')
export class Ticket {
  @PrimaryGeneratedColumn({ name: 'ticket_id' })
  id: number;

  // Зовнішній ключ user_id
  @Column({ name: 'user_id' })
  userId: number;

  @ManyToOne(() => User, (user) => user.tickets)
  @JoinColumn({ name: 'user_id' }) 
  user: User;

  @Column({ name: 'seat_id' })
  seatId: number;

  @Column({ name: 'journey_id' })
  journeyId: number;

  @Column({ name: 'promo_id', nullable: true })
  promoId: number;

  @Column({ type: 'text', nullable: true, name: 'qr_code' })
  qrCode: string;

  @Column({
    type: 'enum',
    enum: TicketStatus,
    default: TicketStatus.NEW,
  })
  status: TicketStatus;

  @Column()
  price: number;

  @Column({ type: 'timestamp without time zone', name: 'date_of_creation' })
  dateOfCreation: Date;
}