import { ApiProperty } from '@nestjs/swagger';
import { IsInt, Min, IsOptional, IsEnum } from 'class-validator';
import { TipoIngresso } from '../../generated/prisma/client';

export class CreateIngressoDto {
  @ApiProperty({ example: 1 })
  @IsInt()
  @Min(1)
  sessaoId: number;

  @ApiProperty({ example: 1 })
  @IsInt()
  @Min(1)
  clienteId: number;

  @ApiProperty({ example: 1 })
  @IsInt()
  @Min(1)
  funcionarioId: number;

  @ApiProperty({ example: "INTEIRA", required: false })
  @IsOptional()
  @IsEnum(TipoIngresso)
  tipo?: TipoIngresso;
}
