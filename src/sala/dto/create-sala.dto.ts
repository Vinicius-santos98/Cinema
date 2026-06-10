import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsNotEmpty, IsInt, Min } from 'class-validator';

export class CreateSalaDto {
  @ApiProperty({ example: "Sala 1" })
  @IsString()
  @IsNotEmpty()
  nome: string;

  @ApiProperty({ example: 120 })
  @IsInt()
  @Min(1)
  capacidade: number;
}
