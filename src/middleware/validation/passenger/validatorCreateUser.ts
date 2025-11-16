import { Request, Response, NextFunction } from 'express';
import { validate } from 'class-validator';
import { CreateUserDto } from '../../../dtos/user/user.dto';

export const validatorCreateUser = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  const userDto = new CreateUserDto();
  userDto.name = req.body.name;
  userDto.surname = req.body.surname;
  userDto.dateOfBirth = req.body.dateOfBirth;
  userDto.sex = req.body.sex;
  userDto.email = req.body.email;
  userDto.phone = req.body.phone;

  const errors = await validate(userDto);

  if (errors.length > 0) {
    return res.status(400).json(errors);
  }

  req.body = userDto;
  return next();
};