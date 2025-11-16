import { Request, Response } from 'express';
import { UserService } from '../services/user.service';
import { UserResponseDto } from '../dtos/user/user.response.dto';

export class UserController {
  private userService = new UserService();

  public create = async (req: Request, res: Response) => {
    try {
      const newUser = await this.userService.create(req.body);
      return res.status(201).json(new UserResponseDto(newUser));
    } catch (error) {
      return res.status(500).json({ message: error.message });
    }
  };

  public update = async (req: Request, res: Response) => {
    try {
      const id = parseInt(req.params.id);
      const updatedUser = await this.userService.update(id, req.body);
      if (!updatedUser) {
        return res.status(404).json({ message: 'User not found' });
      }
      return res.status(200).json(new UserResponseDto(updatedUser));
    } catch (error) {
      return res.status(500).json({ message: error.message });
    }
  };

  public find = async (req: Request, res: Response) => {
    try {
      const users = await this.userService.find();
      return res.status(200).json(users.map(user => new UserResponseDto(user)));
    } catch (error) {
      return res.status(500).json({ message: error.message });
    }
  };

  public findOne = async (req: Request, res: Response) => {
    try {
      const id = parseInt(req.params.id);
      const user = await this.userService.findOne(id);
      if (!user) {
        return res.status(404).json({ message: 'User not found' });
      }
      return res.status(200).json(new UserResponseDto(user));
    } catch (error) {
      return res.status(500).json({ message: error.message });
    }
  };

  public delete = async (req: Request, res: Response) => {
    try {
      const id = parseInt(req.params.id);
      const result = await this.userService.delete(id);
      if (!result.deleted) {
        return res.status(404).json({ message: result.message });
      }
      return res.status(200).json({ message: 'User deleted successfully' });
    } catch (error) {
      return res.status(500).json({ message: error.message });
    }
  };
}