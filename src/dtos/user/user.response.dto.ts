import { User } from '../../orm/entities/User.entity';

export class UserResponseDto {
  id: number;
  name: string;
  surname: string;
  dateOfBirth: Date;
  sex: string;
  email: string;
  phone: string;

  constructor(user: User) {
    this.id = user.id;
    this.name = user.name;
    this.surname = user.surname;
    this.dateOfBirth = user.dateOfBirth;
    this.sex = user.sex;
    this.email = user.email;
    this.phone = user.phone;
  }
}