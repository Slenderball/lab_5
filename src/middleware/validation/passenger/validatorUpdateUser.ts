import { Request, Response, NextFunction } from 'express';
import { validate } from 'class-validator';
import { UpdateUserDto } from '../../../dtos/user/user.dto';

export const validatorUpdateUser = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  const updateDto = new UpdateUserDto();
  updateDto.name = req.body.name;
  updateDto.surname = req.body.surname;
  updateDto.email = req.body.email;
  updateDto.phone = req.body.phone;

  const errors = await validate(updateDto, { skipMissingProperties: true });

  if (errors.length > 0) {
    return res.status(400).json(errors);
  }

  req.body = updateDto;
  return next();
};