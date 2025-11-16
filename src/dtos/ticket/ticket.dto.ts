import {
  IsInt,
  IsNotEmpty,
  IsNumber,
  IsOptional,
  IsEnum,
} from 'class-validator';
import { TicketStatus } from '../../orm/entities/Ticket.entity';

export class CreateTicketDto {
  @IsInt()
  @IsNotEmpty()
  userId: number;

  @IsInt()
  @IsNotEmpty()
  seatId: number;

  @IsInt()
  @IsNotEmpty()
  journeyId: number;

  @IsInt()
  @IsOptional()
  promoId?: number;

  @IsNumber()
  @IsNotEmpty()
  price: number;
}


export class UpdateTicketDto {
  @IsEnum(TicketStatus)
  @IsOptional()
  status?: TicketStatus;

  @IsInt()
  @IsOptional()
  price?: number;
}