import { Module } from '@nestjs/common';
import { PrismaModule } from './prisma/prisma.module';
import { FilmeModule } from './filme/filme.module';
import { SalaModule } from './sala/sala.module';
import { ClienteModule } from './cliente/cliente.module';
import { FuncionarioModule } from './funcionario/funcionario.module';
import { SessaoModule } from './sessao/sessao.module';
import { IngressoModule } from './ingresso/ingresso.module';

@Module({
  imports: [
    PrismaModule,
    FilmeModule,
    SalaModule,
    ClienteModule,
    FuncionarioModule,
    SessaoModule,
    IngressoModule,
  ],
})
export class AppModule {}
