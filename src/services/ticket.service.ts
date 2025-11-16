import { getRepository, Repository } from 'typeorm';
import { Ticket } from '../orm/entities/Ticket.entity';
import { User } from '../orm/entities/User.entity';
import { CreateTicketDto, UpdateTicketDto } from '../dtos/ticket/ticket.dto';

export class TicketService {
  private get ticketRepository(): Repository<Ticket> {
    return getRepository(Ticket);
  }

  private get userRepository(): Repository<User> {
    return getRepository(User);
  }

  async create(ticketDto: CreateTicketDto): Promise<Ticket> {
    const user = await this.userRepository.findOne({ where: { id: ticketDto.userId } });
    if (!user) {
      throw new Error(`User with ID ${ticketDto.userId} not found.`);
    }

    const newTicket = new Ticket();
    newTicket.userId = ticketDto.userId;
    newTicket.seatId = ticketDto.seatId;
    newTicket.journeyId = ticketDto.journeyId;
    newTicket.price = ticketDto.price;
    if (ticketDto.promoId) {
      newTicket.promoId = ticketDto.promoId;
    }

    return this.ticketRepository.save(newTicket);
  }

  async find(): Promise<Ticket[]> {
    return this.ticketRepository.find({
      relations: ['user'],
    });
  }

  async findOne(id: number): Promise<Ticket | null> {
    return this.ticketRepository.findOne({
      where: { id: id },
      relations: ['user'],
    });
  }

  async update(id: number, updateDto: UpdateTicketDto): Promise<Ticket | null> {
    const ticket = await this.ticketRepository.findOne({ where: { id: id } });
    if (!ticket) {
      return null;
    }
    if (updateDto.status) ticket.status = updateDto.status;
    if (updateDto.price) ticket.price = updateDto.price;

    return this.ticketRepository.save(ticket);
  }

  async delete(id: number): Promise<{ deleted: boolean; message?: string }> {
    try {
      const result = await this.ticketRepository.delete(id);
      if (result.affected === 0) {
        return { deleted: false, message: 'Ticket not found' };
      }
      return { deleted: true };
    } catch (error) {
      return { deleted: false, message: error.message };
    }
  }
}