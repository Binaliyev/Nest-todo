import { Injectable, BadRequestException, UnauthorizedException } from '@nestjs/common'
import { InjectModel } from '@nestjs/sequelize'
import { JwtService } from '@nestjs/jwt'

import { CreateUserDto } from './dto/create-user.dto'
import { User } from './model/Users.model'
import { UpdateUserDto } from './dto/update-user.dto'
import { userLoginValidation, userRegisterValidation } from './validation/user.auth.validation'

@Injectable()
export class UsersService {
  constructor(
    @InjectModel(User) private userModel: typeof User,
    private jwtService: JwtService
  ) { }

  async register(dto: CreateUserDto) {
    await userRegisterValidation(dto);
    const exists = await this.userModel.findOne({
      where: { phone: dto.phone }
    })
    if (exists) {
      throw new BadRequestException('User already exists')
    }

    const user = await this.userModel.create(dto)

    const token = this.jwtService.sign({
      sub: user.id,
      phone: user.phone
    })

    return {
      message: "User successFully registered !",
      status: 201,
      user: {
        id: user.id,
        email: user.phone,
        name: user.username
      },
      accessToken: token
    }
  }

  async login(dto: UpdateUserDto) {
    await userLoginValidation(dto);
    const user = await this.userModel.findOne({
      where: { phone: dto.phone }
    });

    if (!user) {
      throw new UnauthorizedException('User not found');
    }

    if (user.password !== dto.password) {
      throw new BadRequestException('Phone or Password error');
    }

    const token = this.jwtService.sign({
      sub: user.id,
      phone: user.phone
    });

    return {
      message: "User successfully logined!",
      status: 200,
      user: {
        id: user.id,
        email: user.phone,
        name: user.username
      },
      accessToken: token
    };
  }
}
