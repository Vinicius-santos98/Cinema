import { ApiProperty } from '@nestjs/swagger';
import { IsInt, Min, IsDateString } from 'class-validator';

export class CreateSessaoDto {
  @ApiProperty({ example: 1 })
  @IsInt()
  @Min(1)
  filmeId: number;

  @ApiProperty({ example: 1 })
  @IsInt()
  @Min(1)
  salaId: number;

  @ApiProperty({ example: "2026-06-09T20:00:00.000Z" })
  @IsDateString()
  inicio: string;

  @ApiProperty({ example: "2026-06-09T22:49:00.000Z" })
  @IsDateString()
  fim: string;
}
