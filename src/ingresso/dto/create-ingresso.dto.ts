import { z } from 'zod';
import { createZodDto } from 'nestjs-zod';

export const CreateIngressoSchema = z.object({
  sessaoId: z.number().int().min(1),
  tipo: z.enum(['INTEIRA', 'MEIA']).optional(),
});

export class CreateIngressoDto extends createZodDto(CreateIngressoSchema) {}
