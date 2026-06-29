import {
  ForbiddenException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { TodoEntity } from './entity/todo.entity';
import {
  CreateTodoDto,
  PaginatedResponseDto,
  PaginationQueryDto,
  UpdateTodoDto,
} from './dto';

@Injectable()
export class TodosService {
  constructor(
    @InjectRepository(TodoEntity)
    private readonly todosRepository: Repository<TodoEntity>,
  ) {}

  async findOne(id: number, userId: string): Promise<TodoEntity> {
    const todo = await this.todosRepository.findOneBy({ id });
    if (!todo) {
      throw new NotFoundException(`Todo ${id} not found`);
    }
    if (todo.userId !== userId) {
      throw new ForbiddenException('You can only get your own todos');
    }
    return todo;
  }

  async findAll(
    { page, limit }: PaginationQueryDto,
    userId: string,
  ): Promise<PaginatedResponseDto<TodoEntity>> {
    const [data, total] = await this.todosRepository.findAndCount({
      where: { userId },
      skip: (page - 1) * limit,
      take: limit,
      order: { id: 'ASC' },
    });

    return { data, page, limit, total };
  }

  create(createTodoDto: CreateTodoDto, userId: string): Promise<TodoEntity> {
    const newTodo = this.todosRepository.create({ ...createTodoDto, userId });
    return this.todosRepository.save(newTodo);
  }

  async update(
    id: number,
    updateDto: UpdateTodoDto,
    userId: string,
  ): Promise<TodoEntity> {
    const todo = await this.todosRepository.findOneBy({ id });
    if (!todo) {
      throw new NotFoundException(`Todo ${id} not found`);
    }
    if (todo.userId !== userId) {
      throw new ForbiddenException('You can only update your own todos');
    }
    Object.assign(todo, updateDto);
    return this.todosRepository.save(todo);
  }

  async delete(id: number, userId: string): Promise<void> {
    const todo = await this.todosRepository.findOneBy({ id });
    if (!todo) {
      throw new NotFoundException(`Todo ${id} not found`);
    }
    if (todo.userId !== userId) {
      throw new ForbiddenException('You can only delete your own todos');
    }

    await this.todosRepository.delete(id);
  }
}
