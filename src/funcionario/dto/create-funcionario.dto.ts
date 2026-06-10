import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsNotEmpty } from 'class-validator';

export class CreateFuncionarioDto {
  @ApiProperty({ example: "Maria Souza" })
  @IsString()
  @IsNotEmpty()
  nome: string;

  @ApiProperty({ example: "F-0001" })
  @IsString()
  @IsNotEmpty()
  matricula: string;
}
