import { z } from 'zod';
import { createZodDto } from 'nestjs-zod';

export const CreateSessaoSchema = z.object({
  filmeId: z.number().int().min(1),
  salaId: z.number().int().min(1),
  inicio: z.string().datetime({ offset: true }),
  fim: z.string().datetime({ offset: true }),
});

export class CreateSessaoDto extends createZodDto(CreateSessaoSchema) {}
