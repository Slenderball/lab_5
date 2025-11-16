import { Ticket } from '../../orm/entities/Ticket.entity';
import { UserResponseDto } from '../user/user.response.dto';


export class TicketResponseDto {
  id: number;
  status: string;
  price: number;
  dateOfCreation: Date;
  user: UserResponseDto | null; 

  constructor(ticket: Ticket) {
    this.id = ticket.id;
    this.status = ticket.status;
    this.price = ticket.price;
    this.dateOfCreation = ticket.dateOfCreation;
    
    if (ticket.user) {
      this.user = new UserResponseDto(ticket.user);
    } else {
      this.user = null;
    }
  }
}