import {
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
import { FuncionarioService } from './funcionario.service';
import { CreateFuncionarioDto } from './dto/create-funcionario.dto';
import { UpdateFuncionarioDto } from './dto/update-funcionario.dto';

@ApiTags('funcionarios')
@Controller('funcionarios')
export class FuncionarioController {
  constructor(private readonly funcionarioService: FuncionarioService) {}

  @Post()
  @ApiOperation({ summary: 'Criar Funcionario' })
  create(@Body() createFuncionarioDto: CreateFuncionarioDto) {
    return this.funcionarioService.create(createFuncionarioDto);
  }

  @Get()
  @ApiOperation({ summary: 'Listar funcionarios' })
  findAll() {
    return this.funcionarioService.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Buscar Funcionario pelo ID' })
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.funcionarioService.findOne(id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Atualizar Funcionario' })
  update(@Param('id', ParseIntPipe) id: number, @Body() updateFuncionarioDto: UpdateFuncionarioDto) {
    return this.funcionarioService.update(id, updateFuncionarioDto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Remover Funcionario' })
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.funcionarioService.remove(id);
  }
}
