import { z } from 'zod';
import { createZodDto } from 'nestjs-zod';

export const CreateFilmeSchema = z.object({
  titulo: z.string().min(1, 'Título é obrigatório'),
  duracaoMinutos: z.number().int().min(1, 'Duração deve ser maior que 0'),
});

export class CreateFilmeDto extends createZodDto(CreateFilmeSchema) {}
