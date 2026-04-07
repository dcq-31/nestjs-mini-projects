import { ApiProperty } from '@nestjs/swagger';
import {
  Column,
  CreateDateColumn,
  Entity,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';

@Entity('posts')
export class PostEntity {
  @ApiProperty({ example: 1 })
  @PrimaryGeneratedColumn()
  id!: number;

  @ApiProperty({ example: 'NestJS' })
  @Column()
  title!: string;

  @ApiProperty({ example: 'NestJS is a Node.js backend framework.' })
  @Column()
  content!: string;

  @ApiProperty({ example: 'backend' })
  @Column()
  category!: string;

  @ApiProperty({ example: ['framework'] })
  @Column('simple-array')
  tags!: string[];

  @ApiProperty({ example: '2023-01-01T00:00:00.000Z' })
  @CreateDateColumn()
  createdAt!: Date;

  @ApiProperty({ example: '2023-01-01T00:00:00.000Z' })
  @UpdateDateColumn()
  updatedAt!: Date;
}
