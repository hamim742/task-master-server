import express, { Request, Response } from 'express';
import { Task } from '../models/task.model';
import QueryBuilder from '../QueryBuilder';
export const taskRouter = express.Router();

// Get all tasks
taskRouter.get('/tasks', async (req: Request, res: Response) => {
  const filter = req.query;
  console.log(filter)
  try {
    const queryBuilder = new QueryBuilder<typeof Task>(Task.find(), {
      ...req.query,
      filter,
    });

    queryBuilder
      .search(['title']) // You can add more searchable fields
      .filter()
      .sort()
      .paginate()
      .fields();

    // Execute the query
    const tasks = await queryBuilder.modelQuery;

    // Count total documents and calculate pagination info
    const pagination = await queryBuilder.countTotal();

    res.json({
      tasks,
      pagination,
    });
  } catch (error) {
    res.status(500).json({ message: 'Error retrieving tasks', error });
  }
});

//get task by id
taskRouter.get('/tasks/:id', async (req: Request, res: Response) => {
  const id = req.params.id;
  console.log(id);
  const task = await Task.findById(req.params.id);
  res.status(201).json(task);
});

// Create new task
taskRouter.post('/tasks', async (req: Request, res: Response) => {
  const task = new Task(req.body);
  const savedTask = await task.save();
  res.status(201).json({ message: 'Task created', task: savedTask });
});

// Update task by ID
taskRouter.patch('/tasks/:id', async (req: Request, res: Response) => {
  const taskId = req.params.id;
  const taskBody = req.body;

  const updatedTask = await Task.findByIdAndUpdate(taskId, taskBody, {
    new: true,
  });
  res.status(201).json({ message: 'Task updated', task: updatedTask });
});

// Delete task by ID
taskRouter.delete('/tasks/:id', async (req: Request, res: Response) => {
  const taskId = req.params.id;
  console.log(taskId);
  await Task.findByIdAndDelete(taskId);
  res.json({ message: 'Task deleted' });
});

//update completed task
taskRouter.patch(
  '/update-completed-tasks/:id',
  async (req: Request, res: Response) => {
    const taskId = req.params.id;
    const taskBody = req.body;
    console.log(taskBody);
    const updatedTask = await Task.findByIdAndUpdate(taskId, taskBody, {
      new: true,
    });
    res.status(201).json({ message: 'Task updated', task: updatedTask });
  }
);
