import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { TodoEntity } from './entity/todo.entity';
import { TodosController } from './todos.controller';
import { TodosService } from './todos.service';
import { JwtAuthModule } from 'src/auth/jwt-auth.module';

@Module({
  imports: [TypeOrmModule.forFeature([TodoEntity]), JwtAuthModule],
  controllers: [TodosController],
  providers: [TodosService],
  exports: [TodosService],
})
export class TodoModule {}
