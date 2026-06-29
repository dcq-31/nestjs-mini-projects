import {
  Body,
  ClassSerializerInterceptor,
  Controller,
  Delete,
  Get,
  HttpCode,
  HttpStatus,
  Param,
  ParseIntPipe,
  Post,
  Put,
  Query,
  UseGuards,
  UseInterceptors,
} from '@nestjs/common';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { TodosService } from './todos.service';
import {
  CreateTodoDto,
  PaginatedResponseDto,
  PaginationQueryDto,
  UpdateTodoDto,
} from './dto';
import { TodoEntity } from './entity/todo.entity';
import { AuthGuard } from 'src/auth/guard/auth.guard';
import { CurrentUser } from 'src/auth/decorators/current-user.decorator';
import type { JwtPayload } from 'src/auth/types';

@ApiTags('todos')
@ApiBearerAuth()
@Controller('todos')
@UseGuards(AuthGuard)
@UseInterceptors(ClassSerializerInterceptor)
export class TodosController {
  constructor(private readonly todosService: TodosService) {}

  @Post()
  create(
    @Body() createTodoDto: CreateTodoDto,
    @CurrentUser() user: JwtPayload,
  ): Promise<TodoEntity> {
    return this.todosService.create(createTodoDto, user.sub);
  }

  @Get()
  findAll(
    @Query() paginationQueryDto: PaginationQueryDto,
    @CurrentUser() user: JwtPayload,
  ): Promise<PaginatedResponseDto<TodoEntity>> {
    return this.todosService.findAll(paginationQueryDto, user.sub);
  }

  @Put(':id')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateTodoDto: UpdateTodoDto,
    @CurrentUser() user: JwtPayload,
  ): Promise<TodoEntity> {
    return this.todosService.update(id, updateTodoDto, user.sub);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  delete(
    @Param('id', ParseIntPipe) id: number,
    @CurrentUser() user: JwtPayload,
  ): Promise<void> {
    return this.todosService.delete(id, user.sub);
  }
}
