import { ApiProperty } from '@nestjs/swagger';
import { ArrayMinSize, IsArray, IsNotEmpty, IsString } from 'class-validator';

export class CreatePostDto {
  @ApiProperty({
    example: 'NestJS',
  })
  @IsString()
  @IsNotEmpty()
  title!: string;

  @ApiProperty({
    example: 'NestJS is a Node.js backend framework.',
  })
  @IsString()
  @IsNotEmpty()
  content!: string;

  @ApiProperty({
    example: 'backend',
  })
  @IsString()
  @IsNotEmpty()
  category!: string;

  @ApiProperty({
    example: ['framework'],
  })
  @IsArray()
  @IsString({ each: true })
  @ArrayMinSize(1)
  tags!: string[];
}
