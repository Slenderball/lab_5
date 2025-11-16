import { getRepository, Repository } from 'typeorm';
import { User } from '../orm/entities/User.entity';
import { CreateUserDto, UpdateUserDto } from '../dtos/user/user.dto';

export class UserService {
  private get userRepository(): Repository<User> {
    return getRepository(User);
  }

  async create(userDto: CreateUserDto): Promise<User> {
    const existingUser = await this.userRepository.findOne({
      where: [{ email: userDto.email }, { phone: userDto.phone }],
    });
    if (existingUser) {
      throw new Error('User with this email or phone already exists.');
    }

    const newUser = new User();
    newUser.name = userDto.name;
    newUser.surname = userDto.surname;
    newUser.dateOfBirth = new Date(userDto.dateOfBirth);
    newUser.sex = userDto.sex;
    newUser.email = userDto.email;
    newUser.phone = userDto.phone;

    return this.userRepository.save(newUser);
  }

  async find(): Promise<User[]> {
    return this.userRepository.find();
  }

  async findOne(id: number): Promise<User | null> {
    return this.userRepository.findOne({
      where: { id: id },
      relations: ['tickets'],
    });
  }

  async update(id: number, updateDto: UpdateUserDto): Promise<User | null> {
    const user = await this.userRepository.findOne({ where: { id: id } });
    if (!user) {
      return null;
    }
    if (updateDto.name) user.name = updateDto.name;
    if (updateDto.surname) user.surname = updateDto.surname;
    if (updateDto.email) user.email = updateDto.email;
    if (updateDto.phone) user.phone = updateDto.phone;

    return this.userRepository.save(user);
  }

  async delete(id: number): Promise<{ deleted: boolean; message?: string }> {
    try {
      const result = await this.userRepository.delete(id);
      if (result.affected === 0) {
        return { deleted: false, message: 'User not found' };
      }
      return { deleted: true };
    } catch (error) {
      if (error.code === '23503') {
        return { deleted: false, message: 'Cannot delete user, they have existing tickets.' };
      }
      return { deleted: false, message: error.message };
    }
  }
}