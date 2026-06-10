# Cinema API — NestJS + Prisma

CRUD de cinema (Filme, Sala, Cliente, Funcionário, Sessão, Ingresso) com NestJS, Prisma e PostgreSQL.

## Pré-requisitos

- Node.js 20+
- PostgreSQL rodando e acessível

## Instalação

```bash
# 1. Instalar dependências
npm install

# 2. Configurar o banco
cp .env.example .env
# edite .env com as credenciais do seu PostgreSQL

# 3. Gerar o Prisma Client
npx prisma generate

# 4. Criar as tabelas (migration)
npx prisma migrate dev --name init

# 5. Rodar a aplicação
npm run start:dev
```

Acesse a documentação Swagger em: http://localhost:3000/api

## Recursos disponíveis

Cada recurso expõe CRUD completo (`POST`, `GET`, `GET/:id`, `PATCH/:id`, `DELETE/:id`):

- `/filmes`
- `/salas`
- `/clientes`
- `/funcionarios`
- `/sessoes`
- `/ingressos`

## Estrutura

| Camada     | Responsabilidade                                  |
| ---------- | ------------------------------------------------- |
| DTO        | Forma e validação dos dados de entrada            |
| Controller | Rotas HTTP e extração de parâmetros               |
| Service    | Regra de negócio e chamadas ao Prisma             |
| Prisma     | Comunicação direta com o PostgreSQL               |
