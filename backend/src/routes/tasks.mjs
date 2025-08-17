import express from 'express';
import { createTask, deleteTask, getTasks, updateTask } from '../controllers/tasks.mjs';

export const tasksRouter = express.Router();

// tasksRouter.get('/:id', getTasks);
// tasksRouter.post('/:id', createTask);
// tasksRouter.put('/:id', updateTask);
// tasksRouter.delete('/:id', deleteTask);

tasksRouter.get('/', getTasks);
tasksRouter.post('/', createTask);
tasksRouter.patch('/:id', updateTask);
tasksRouter.delete('/:id', deleteTask);