import { Module } from '@nestjs/common';
import { ConfigModule, ConfigType } from '@nestjs/config';
import {
  appConfig,
  databaseConfig,
  envValidationSchema,
  jwtConfig,
} from './config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AuthModule } from './auth/auth.module';
import { UsersModule } from './users/users.module';
import { UserEntity } from './users/entity/user.entity';
import { TodoModule } from './todos/todos.module';
import { TodoEntity } from './todos/entity/todo.entity';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      validationSchema: envValidationSchema,
      validationOptions: { abortEarly: true, allowUnknown: false },
      load: [appConfig, databaseConfig, jwtConfig],
    }),
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      inject: [databaseConfig.KEY],
      useFactory: (databaseConf: ConfigType<typeof databaseConfig>) => ({
        type: 'postgres',
        host: databaseConf.host,
        port: databaseConf.port,
        username: databaseConf.username,
        password: databaseConf.password,
        database: databaseConf.name,
        entities: [UserEntity, TodoEntity],
        synchronize: databaseConf.synchronize,
      }),
    }),
    AuthModule,
    UsersModule,
    TodoModule,
  ],
})
export class AppModule {}
