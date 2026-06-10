import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsNotEmpty } from 'class-validator';

export class CreateClienteDto {
  @ApiProperty({ example: "João Silva" })
  @IsString()
  @IsNotEmpty()
  nome: string;

  @ApiProperty({ example: "123.456.789-00" })
  @IsString()
  @IsNotEmpty()
  cpf: string;
}
