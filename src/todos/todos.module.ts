import { Module } from '@nestjs/common';
import { TodosService } from './todos.service';
import { TodosController } from './todos.controller';
import { SequelizeModule } from '@nestjs/sequelize';
import { Todo } from './model/Todos.model';

@Module({
  imports : [
    SequelizeModule.forFeature([Todo])
  ],
  controllers: [TodosController],
  providers: [TodosService],
})
export class TodosModule {}
