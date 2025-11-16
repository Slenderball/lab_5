import { Request, Response, NextFunction } from 'express';
import { validate } from 'class-validator';
import { CreateTicketDto } from '../../../dtos/ticket/ticket.dto';

export const validatorCreateTicket = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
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

  req.body = ticketDto;
  return next();
};