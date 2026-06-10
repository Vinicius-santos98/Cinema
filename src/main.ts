import { ValidationPipe } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import { SwaggerModule, DocumentBuilder } from '@nestjs/swagger';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
    }),
  );

  const config = new DocumentBuilder()
    .setTitle('Cinema API')
    .setDescription('API de Cinema com NestJS e Prisma')
    .setVersion('1.0')
    .addTag('filmes')
    .addTag('salas')
    .addTag('clientes')
    .addTag('funcionarios')
    .addTag('sessoes')
    .addTag('ingressos')
    .build();

  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api', app, document);

  await app.listen(3000);
  console.log('Aplicação rodando em: http://localhost:3000/api');
}
bootstrap();
