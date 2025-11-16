import { Request, Response } from 'express';
import { TicketService } from '../services/ticket.service';
import { TicketResponseDto } from '../dtos/ticket/ticket.response.dto';

export class TicketController {
  private ticketService = new TicketService();

  public create = async (req: Request, res: Response) => {
    try {
      const newTicket = await this.ticketService.create(req.body);
      return res.status(201).json(new TicketResponseDto(newTicket));
    } catch (error) {
      return res.status(500).json({ message: error.message });
    }
  };

  public update = async (req: Request, res: Response) => {
    try {
      const id = parseInt(req.params.id);
      const updatedTicket = await this.ticketService.update(id, req.body);
      if (!updatedTicket) {
        return res.status(404).json({ message: 'Ticket not found' });
      }
      return res.status(200).json(new TicketResponseDto(updatedTicket));
    } catch (error) {
      return res.status(500).json({ message: error.message });
    }
  };

  public find = async (req: Request, res: Response) => {
    try {
      const tickets = await this.ticketService.find();
      return res.status(200).json(tickets.map(ticket => new TicketResponseDto(ticket)));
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
      return res.status(200).json(new TicketResponseDto(ticket));
    } catch (error) {
      return res.status(500).json({ message: error.message });
    }
  };

  public delete = async (req: Request, res: Response) => {
    try {
      const id = parseInt(req.params.id);
      const result = await this.ticketService.delete(id);
      if (!result.deleted) {
        return res.status(404).json({ message: result.message });
      }
      return res.status(200).json({ message: 'Ticket deleted successfully' });
    } catch (error) {
      return res.status(500).json({ message: error.message });
    }
  };
}