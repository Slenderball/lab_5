import { Request, Response } from 'express';
import { TicketService } from '../services/ticket.service';
import { CreateTicketDto, UpdateTicketDto } from '../dtos/ticket/ticket.dto';
import { validate } from 'class-validator';

export class TicketController {
  private ticketService = new TicketService();

  public create = async (req: Request, res: Response) => {
    try {
      const ticketDto = new CreateTicketDto();
      ticketDto.userId = req.body.userId;
      ticketDto.seatId = req.body.seatId;
      ticketDto.journeyId = req.body.journeyId;
      ticketDto.promoId = req.body.promoId;
      ticketDto.price = req.body.price;

      const errors = await validate(ticketDto);
      if (errors.length > 0) {
        return res.status(400).json(errors);
      }

      const newTicket = await this.ticketService.create(ticketDto);
      return res.status(201).json(newTicket);
    } catch (error) {
      return res.status(500).json({ message: error.message });
    }
  };

  public find = async (req: Request, res: Response) => {
    try {
      const tickets = await this.ticketService.find();
      return res.status(200).json(tickets);
    } catch (error) {
      return res.status(500).json({ message: error.message });
    }
  };

  public findOne = async (req: Request, res: Response) => {
    try {
      const id = parseInt(req.params.id);
      const ticket = await this.ticketService.findOne(id);
      if (!ticket) {
        return res.status(404).json({ message: 'Ticket not found' });
      }
      return res.status(200).json(ticket);
    } catch (error) {
      return res.status(500).json({ message: error.message });
    }
  };
  
  public update = async (req: Request, res: Response) => { /* ... */ };
  public delete = async (req: Request, res: Response) => { /* ... */ };
}