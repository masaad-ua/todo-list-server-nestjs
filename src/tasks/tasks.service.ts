import { Injectable, NotFoundException } from '@nestjs/common';
import { TaskI } from './model/task.model';
import { CreateTaskDto } from './dto/create-task.dto';

@Injectable()
export class TasksService {

  private tasks: TaskI[] = [];

  findAll(): TaskI[] {
    return this.tasks;
  }

  private generateId(): number {
    return Math.floor(Math.random() * 1000);
  }

  public create(dto: CreateTaskDto): TaskI {
    const task: TaskI = {
      id: this.generateId(),
      text: dto.text,
    };
    this.tasks.push(task);
    return task;
  }


  public delete(id: number): void {
    const taskExists = this.tasks.some((task) => task.id === id);
    if (!taskExists) {
      throw new NotFoundException(`Task with id ${id} not found`);
    }
    this.tasks = this.tasks.filter((task) => task.id !== id);
  }

}
