import { BadRequestException } from "@nestjs/common";
import { CreateUserDto } from "../dto/create-user.dto";
import { UpdateUserDto } from "../dto/update-user.dto";

export async function userRegisterValidation(user: CreateUserDto) {
    const { username, lastname, password, phone } = user;
    if (!username) throw new BadRequestException("Username is required");
    if (!lastname) throw new BadRequestException("Lastname is required");
    if (!phone) throw new BadRequestException("Phone is required");
    if (!password) throw new BadRequestException("Password is required");
    return true;
};
export async function userLoginValidation(user: UpdateUserDto) {
    const { password, phone } = user;
    if (!phone) throw new BadRequestException("Phone is required");
    if (!password) throw new BadRequestException("Password is required");
    return true;
};