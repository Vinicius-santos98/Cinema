import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateFuncionarioDto } from './dto/create-funcionario.dto';
import { UpdateFuncionarioDto } from './dto/update-funcionario.dto';

@Injectable()
export class FuncionarioService {
  constructor(private prisma: PrismaService) {}

  create(createFuncionarioDto: CreateFuncionarioDto) {
    return this.prisma.funcionario.create({ data: createFuncionarioDto });
  }

  findAll() {
    return this.prisma.funcionario.findMany();
  }

  async findOne(id: number) {
    const registro = await this.prisma.funcionario.findUnique({ where: { id } });
    if (!registro) throw new NotFoundException(`Funcionario ${id} não encontrado(a)`);
    return registro;
  }

  async update(id: number, updateFuncionarioDto: UpdateFuncionarioDto) {
    await this.findOne(id);
    return this.prisma.funcionario.update({ where: { id }, data: updateFuncionarioDto });
  }

  async remove(id: number) {
    await this.findOne(id);
    return this.prisma.funcionario.delete({ where: { id } });
  }
}
