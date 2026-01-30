import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { UsersService } from './users.service';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { ApiBody, ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger';

@ApiTags("Auth")

@Controller("auth")
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Post("register")
  @ApiOperation({summary : "Authentication Register User"})
  @ApiBody({type : CreateUserDto})
  @ApiResponse({status : 201, description : "User successfully Registered"})
  create(@Body() createUserDto: CreateUserDto) {
    return this.usersService.register(createUserDto);
  };

  @Post("login")
  @ApiOperation({summary : "Authentication Login User"})
  @ApiBody({type : UpdateUserDto})
  @ApiResponse({status : 200, description : "User Logined in successfully"})
  login(@Body() updateUserDto : UpdateUserDto){
    return this.usersService.login(updateUserDto)
  }

}
