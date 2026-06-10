import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsNotEmpty, IsInt, Min } from 'class-validator';

export class CreateFilmeDto {
  @ApiProperty({ example: "Interestelar" })
  @IsString()
  @IsNotEmpty()
  titulo: string;

  @ApiProperty({ example: 169 })
  @IsInt()
  @Min(1)
  duracaoMinutos: number;
}
