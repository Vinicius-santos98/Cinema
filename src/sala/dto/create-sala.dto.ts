import { z } from 'zod';
import { createZodDto } from 'nestjs-zod';

export const CreateSalaSchema = z.object({
  nome: z.string().min(1, 'Nome é obrigatório'),
  capacidade: z.number().int().min(1, 'Capacidade deve ser maior que 0'),
});

export class CreateSalaDto extends createZodDto(CreateSalaSchema) {}
