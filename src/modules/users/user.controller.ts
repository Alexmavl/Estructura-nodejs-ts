
import { Request, Response } from 'express';
import { UserService } from './user.service';

const service = new UserService();

export const getUsers = async (_req: Request, res: Response) => {
  const users = await service.list();
  res.json(users);
};

export const createUser = async (req: Request, res: Response) => {
  try {
    const created = await service.create(req.body);
    res.status(201).json(created);
  } catch (err: any) {
    if (err?.message === 'EMAIL_ALREADY_EXISTS') {
      return res.status(409).json({ message: 'El email ya existe' });
    }
    return res.status(500).json({ message: 'Error creando usuario' });
  }
};