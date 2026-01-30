import { Controller, Get, Post, Body, Param, Delete, Put} from '@nestjs/common';
import { TodosService } from './todos.service';
import { CreateTodoDto } from './dto/create-todo.dto';
import { UpdateTodoDto } from './dto/update-todo.dto';
import { ApiBearerAuth, ApiBody, ApiOperation, ApiParam, ApiTags } from '@nestjs/swagger';


@ApiTags()
@ApiBearerAuth()
@Controller('todo')

export class TodosController {
  constructor(private readonly todosService: TodosService) {}

  @Post("create")
  @ApiOperation({summary : "Create new Todo"})
  @ApiBody({type : CreateTodoDto})
  create(@Body() createTodoDto: CreateTodoDto) {
    return this.todosService.create(createTodoDto);
  }

  @Get("all")
  @ApiOperation({summary : "Get all todos"})
  findAll() {
    return this.todosService.findAll();
  }

  @Get(':id')
  @ApiOperation({summary : "Get todo by Id"})
  @ApiParam({name : "id", example : 1})
  findOne(@Param('id') id: string) {
    return this.todosService.findOne(+id);
  }

  @Put(':id')
  @ApiOperation({summary : "Update todo by Id"})
  @ApiParam({name : "id", example : 1})
  @ApiBody({type : UpdateTodoDto})
  update(@Param('id') id: string, @Body() updateTodoDto: UpdateTodoDto) {
    return this.todosService.update(+id, updateTodoDto);
  }


  @Delete(':id')
  @ApiOperation({summary : "Delete Todo by Id "})
  @ApiParam({name : "id", example : 1})
  remove(@Param('id') id: string) {
    return this.todosService.remove(+id);
  }
}
