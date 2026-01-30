import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/sequelize';
import { Todo } from './model/Todos.model';
import { User } from '../users/model/Users.model';
import { CreateTodoDto } from './dto/create-todo.dto';
import { UpdateTodoDto } from './dto/update-todo.dto';
import { todoCreateValidation } from './validation/todo.validation';

@Injectable()
export class TodosService {
  constructor(
    @InjectModel(Todo) private todoModel: typeof Todo
  ) { }
  async create(createTodoDto: CreateTodoDto) {
    await todoCreateValidation(createTodoDto);
    const todo = await this.todoModel.create(createTodoDto);
    return todo;
  }

  async findAll() {
    return this.todoModel.findAll({
      include: [
        {
          model: User,
          attributes: ['username']
        }
      ]
    });
  }

  async findOne(id: number) {
    const todo = await this.todoModel.findOne({
      where: { id },
      include: [
        {
          model: User,
          attributes: ['username']
        }
      ]
    });

    if (!todo) throw new NotFoundException('Todo not found');
    return todo;
  }

  async update(id: number, updateTodoDto: UpdateTodoDto) {
    const todo = await this.todoModel.findByPk(id);
    if (!todo) throw new NotFoundException('Todo not found');

    await todo.update(updateTodoDto);
    return this.findOne(id);
  }

  async remove(id: number) {
    const todo = await this.todoModel.findByPk(id);
    if (!todo) throw new NotFoundException('Todo not found');

    await todo.destroy();
    return { message: 'Todo deleted successfully' };
  }


}
