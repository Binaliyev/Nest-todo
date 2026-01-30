import { BadRequestException } from "@nestjs/common";
import { CreateTodoDto } from "../dto/create-todo.dto";

export async function todoCreateValidation(todo: CreateTodoDto) {
    const { title, description, userId } = todo;
    if (!title) throw new BadRequestException("Title is required");
    if (!description) throw new BadRequestException("Description is required");
    if (!userId) throw new BadRequestException("User id is required");
    return true;
};