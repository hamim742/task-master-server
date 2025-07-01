import express, { Request, Response } from 'express';
import { User } from '../models/users.model';

export const userRouter = express.Router();
//gel all users
userRouter.get('/users', async (req: Request, res: Response) => {
  try {
    const users = await User.find();
    res.status(200).json(users);
  } catch (error) {
    res.status(500).json({ message: 'Error retrieving users', error });
  }
});

//post user
userRouter.post('/users', async (req: Request, res: Response) => {
  const body = req.body;
  console.log(body);
  try {
    const user = await User.create(body);
    res.status(201).json({ user, message: 'User created' });
  } catch (error) {
    res.status(500).json({ message: 'Error creating user', error });
  }
});

//delete user
userRouter.delete('/users/:id', async (req: Request, res: Response) => {
  const id = req.params.id;
  try {
    await User.findByIdAndDelete(id);
    res.status(200).json({ message: 'User deleted' });
  } catch (error) {
    res.status(500).json({ message: 'Error deleting user', error });
  }
});

//get single user
userRouter.get('/users/:id', async (req: Request, res: Response) => {
  const id = req.params.id;
  try {
    const user = await User.findById(id);
    res.status(200).json(user);
  } catch (error) {
    res.status(500).json({ message: 'Error retrieving user', error });
  }
});
