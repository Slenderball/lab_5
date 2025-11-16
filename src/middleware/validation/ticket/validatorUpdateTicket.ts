import { Request, Response, NextFunction } from 'express';
import { validate } from 'class-validator';
import { UpdateTicketDto } from '../../../dtos/ticket/ticket.dto';

export const validatorUpdateTicket = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  const updateDto = new UpdateTicketDto();
  updateDto.status = req.body.status;
  updateDto.price = req.body.price;
  
  const errors = await validate(updateDto, { skipMissingProperties: true });

  if (errors.length > 0) {
    return res.status(400).json(errors);
  }

  req.body = updateDto;
  return next();
};