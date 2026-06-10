import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateSalaDto } from './dto/create-sala.dto';
import { UpdateSalaDto } from './dto/update-sala.dto';

@Injectable()
export class SalaService {
  constructor(private prisma: PrismaService) {}

  create(createSalaDto: CreateSalaDto) {
    return this.prisma.sala.create({ data: createSalaDto });
  }

  findAll() {
    return this.prisma.sala.findMany();
  }

  async findOne(id: number) {
    const registro = await this.prisma.sala.findUnique({ where: { id } });
    if (!registro) throw new NotFoundException(`Sala ${id} não encontrado(a)`);
    return registro;
  }

  async update(id: number, updateSalaDto: UpdateSalaDto) {
    await this.findOne(id);
    return this.prisma.sala.update({ where: { id }, data: updateSalaDto });
  }

  async remove(id: number) {
    await this.findOne(id);
    return this.prisma.sala.delete({ where: { id } });
  }
}
