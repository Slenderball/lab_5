import {
  IsString,
  IsEmail,
  IsDateString,
  IsOptional,
  IsEnum,
  IsPhoneNumber,
  IsNotEmpty,
} from 'class-validator';

import { Gender } from '../../orm/entities/User.entity';


export class CreateUserDto {
  @IsString()
  @IsNotEmpty()
  name: string;

  @IsString()
  @IsNotEmpty()
  surname: string;

  @IsDateString()
  dateOfBirth: string;

  @IsEnum(Gender)
  @IsOptional()
  sex?: Gender;

  @IsEmail()
  email: string;

  @IsPhoneNumber('UA')
  phone: string;
}

export class UpdateUserDto {
  @IsString()
  @IsOptional()
  name?: string;

  @IsString()
  @IsOptional()
  surname?: string;

  @IsEmail()
  @IsOptional()
  email?: string;

  @IsPhoneNumber('UA')
  @IsOptional()
  phone?: string;
}