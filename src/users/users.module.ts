import { Module } from '@nestjs/common';
import { UsersService } from './users.service';
import { UsersController } from './users.controller';
import { SequelizeModule } from '@nestjs/sequelize';
import { User } from './model/Users.model';
import { JwtModule } from '@nestjs/jwt';

@Module({
  imports : [
    SequelizeModule.forFeature([User]),
    JwtModule.register({
      secret : "mySecretTokenKey",
      signOptions : {expiresIn : "1h"}
    })
  ],
  controllers: [UsersController],
  providers: [UsersService],
})

export class UsersModule {}
