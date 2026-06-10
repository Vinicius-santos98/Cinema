import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const SRC = join(process.cwd(), 'src');

// Definição das entidades, campos e validações
const entities = [
  {
    name: 'filme',
    Class: 'Filme',
    plural: 'filmes',
    model: 'filme',
    fields: [
      { name: 'titulo', type: 'string', notEmpty: true, example: 'Interestelar' },
      { name: 'duracaoMinutos', type: 'int', min: 1, example: 169 },
    ],
  },
  {
    name: 'sala',
    Class: 'Sala',
    plural: 'salas',
    model: 'sala',
    fields: [
      { name: 'nome', type: 'string', notEmpty: true, example: 'Sala 1' },
      { name: 'capacidade', type: 'int', min: 1, example: 120 },
    ],
  },
  {
    name: 'cliente',
    Class: 'Cliente',
    plural: 'clientes',
    model: 'cliente',
    fields: [
      { name: 'nome', type: 'string', notEmpty: true, example: 'João Silva' },
      { name: 'cpf', type: 'string', notEmpty: true, example: '123.456.789-00' },
    ],
  },
  {
    name: 'funcionario',
    Class: 'Funcionario',
    plural: 'funcionarios',
    model: 'funcionario',
    fields: [
      { name: 'nome', type: 'string', notEmpty: true, example: 'Maria Souza' },
      { name: 'matricula', type: 'string', notEmpty: true, example: 'F-0001' },
    ],
  },
  {
    name: 'sessao',
    Class: 'Sessao',
    plural: 'sessoes',
    model: 'sessao',
    fields: [
      { name: 'filmeId', type: 'int', min: 1, example: 1 },
      { name: 'salaId', type: 'int', min: 1, example: 1 },
      { name: 'inicio', type: 'date', example: '2026-06-09T20:00:00.000Z' },
      { name: 'fim', type: 'date', example: '2026-06-09T22:49:00.000Z' },
    ],
  },
  {
    name: 'ingresso',
    Class: 'Ingresso',
    plural: 'ingressos',
    model: 'ingresso',
    fields: [
      { name: 'sessaoId', type: 'int', min: 1, example: 1 },
      { name: 'clienteId', type: 'int', min: 1, example: 1 },
      { name: 'funcionarioId', type: 'int', min: 1, example: 1 },
      { name: 'tipo', type: 'enum', enum: 'TipoIngresso', values: ['INTEIRA', 'MEIA'], optional: true, example: 'INTEIRA' },
    ],
  },
];

function tsType(f) {
  if (f.type === 'int') return 'number';
  if (f.type === 'date') return 'string';
  if (f.type === 'enum') return f.enum;
  return 'string';
}

function validators(f) {
  const v = [];
  if (f.optional) v.push('@IsOptional()');
  if (f.type === 'int') {
    v.push('@IsInt()');
    if (f.min !== undefined) v.push(`@Min(${f.min})`);
  } else if (f.type === 'date') {
    v.push('@IsDateString()');
  } else if (f.type === 'enum') {
    v.push(`@IsEnum(${f.enum})`);
  } else {
    v.push('@IsString()');
    if (f.notEmpty) v.push('@IsNotEmpty()');
  }
  return v;
}

function importsForCreate(e) {
  const set = new Set();
  for (const f of e.fields) {
    if (f.optional) set.add('IsOptional');
    if (f.type === 'int') {
      set.add('IsInt');
      if (f.min !== undefined) set.add('Min');
    } else if (f.type === 'date') {
      set.add('IsDateString');
    } else if (f.type === 'enum') {
      set.add('IsEnum');
    } else {
      set.add('IsString');
      if (f.notEmpty) set.add('IsNotEmpty');
    }
  }
  return [...set];
}

function createDto(e) {
  const cvImports = importsForCreate(e);
  const enumImport = e.fields.some((f) => f.type === 'enum')
    ? `import { TipoIngresso } from '../../generated/prisma/client';\n`
    : '';
  const lines = e.fields
    .map((f) => {
      const apiOpts = [`example: ${JSON.stringify(f.example)}`];
      if (f.optional) apiOpts.push('required: false');
      const vals = validators(f).map((v) => `  ${v}`).join('\n');
      return `  @ApiProperty({ ${apiOpts.join(', ')} })\n${vals}\n  ${f.name}${f.optional ? '?' : ''}: ${tsType(f)};`;
    })
    .join('\n\n');
  return `import { ApiProperty } from '@nestjs/swagger';
import { ${cvImports.join(', ')} } from 'class-validator';
${enumImport}
export class Create${e.Class}Dto {
${lines}
}
`;
}

function updateDto(e) {
  return `import { PartialType } from '@nestjs/swagger';
import { Create${e.Class}Dto } from './create-${e.name}.dto';

export class Update${e.Class}Dto extends PartialType(Create${e.Class}Dto) {}
`;
}

function service(e) {
  return `import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { Create${e.Class}Dto } from './dto/create-${e.name}.dto';
import { Update${e.Class}Dto } from './dto/update-${e.name}.dto';

@Injectable()
export class ${e.Class}Service {
  constructor(private prisma: PrismaService) {}

  create(create${e.Class}Dto: Create${e.Class}Dto) {
    return this.prisma.${e.model}.create({ data: create${e.Class}Dto });
  }

  findAll() {
    return this.prisma.${e.model}.findMany();
  }

  async findOne(id: number) {
    const registro = await this.prisma.${e.model}.findUnique({ where: { id } });
    if (!registro) throw new NotFoundException(\`${e.Class} \${id} não encontrado(a)\`);
    return registro;
  }

  async update(id: number, update${e.Class}Dto: Update${e.Class}Dto) {
    await this.findOne(id);
    return this.prisma.${e.model}.update({ where: { id }, data: update${e.Class}Dto });
  }

  async remove(id: number) {
    await this.findOne(id);
    return this.prisma.${e.model}.delete({ where: { id } });
  }
}
`;
}

function controller(e) {
  return `import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  ParseIntPipe,
} from '@nestjs/common';
import { ApiTags, ApiOperation } from '@nestjs/swagger';
import { ${e.Class}Service } from './${e.name}.service';
import { Create${e.Class}Dto } from './dto/create-${e.name}.dto';
import { Update${e.Class}Dto } from './dto/update-${e.name}.dto';

@ApiTags('${e.plural}')
@Controller('${e.plural}')
export class ${e.Class}Controller {
  constructor(private readonly ${e.name}Service: ${e.Class}Service) {}

  @Post()
  @ApiOperation({ summary: 'Criar ${e.Class}' })
  create(@Body() create${e.Class}Dto: Create${e.Class}Dto) {
    return this.${e.name}Service.create(create${e.Class}Dto);
  }

  @Get()
  @ApiOperation({ summary: 'Listar ${e.plural}' })
  findAll() {
    return this.${e.name}Service.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Buscar ${e.Class} pelo ID' })
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.${e.name}Service.findOne(id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Atualizar ${e.Class}' })
  update(@Param('id', ParseIntPipe) id: number, @Body() update${e.Class}Dto: Update${e.Class}Dto) {
    return this.${e.name}Service.update(id, update${e.Class}Dto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Remover ${e.Class}' })
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.${e.name}Service.remove(id);
  }
}
`;
}

function module(e) {
  return `import { Module } from '@nestjs/common';
import { ${e.Class}Service } from './${e.name}.service';
import { ${e.Class}Controller } from './${e.name}.controller';

@Module({
  controllers: [${e.Class}Controller],
  providers: [${e.Class}Service],
})
export class ${e.Class}Module {}
`;
}

for (const e of entities) {
  const dir = join(SRC, e.name);
  mkdirSync(join(dir, 'dto'), { recursive: true });
  writeFileSync(join(dir, 'dto', `create-${e.name}.dto.ts`), createDto(e));
  writeFileSync(join(dir, 'dto', `update-${e.name}.dto.ts`), updateDto(e));
  writeFileSync(join(dir, `${e.name}.service.ts`), service(e));
  writeFileSync(join(dir, `${e.name}.controller.ts`), controller(e));
  writeFileSync(join(dir, `${e.name}.module.ts`), module(e));
  console.log('Gerado:', e.name);
}

// app.module.ts
const appModule = `import { Module } from '@nestjs/common';
import { PrismaModule } from './prisma/prisma.module';
${entities.map((e) => `import { ${e.Class}Module } from './${e.name}/${e.name}.module';`).join('\n')}

@Module({
  imports: [
    PrismaModule,
${entities.map((e) => `    ${e.Class}Module,`).join('\n')}
  ],
})
export class AppModule {}
`;
writeFileSync(join(SRC, 'app.module.ts'), appModule);
console.log('Gerado: app.module.ts');
