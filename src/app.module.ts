import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { SequelizeModule } from '@nestjs/sequelize';
import { TodosModule } from './todos/todos.module';
import { Todo } from './todos/model/Todos.model';
import { UsersModule } from './users/users.module';
import { User } from './users/model/Users.model';

@Module({
  imports: [
    ConfigModule.forRoot({
      envFilePath : ".env",
      isGlobal : true
    }),
    SequelizeModule.forRoot({
      dialect : "postgres",
      database : process.env.DB_NAME,
      host : process.env.DB_HOST,
      password : process.env.DB_PASSWORD,
      username : process.env.DB_USER,
      port : process.env.DB_PORT ? Number(process.env.DB_PORT) : 5432,
      logging : false ,
      synchronize : true,
      autoLoadModels : true,
      models : [Todo, User]
    }),
    TodosModule,
    UsersModule
  ],
  controllers: [], 
  providers: [],
})
export class AppModule {}
