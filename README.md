# Sobra Boa 🍲

Aplicação web responsiva que conecta **estabelecimentos com excedentes de alimentos**
(padarias, mercados, restaurantes) a **entidades sociais** (ONGs, bancos de alimentos,
cozinhas comunitárias) da mesma cidade — reduzindo o desperdício e levando comida boa a
quem precisa. Amparado pela **Lei nº 14.016/2020**.

Projeto da disciplina **PI: Projeto e Implementação de Aplicativos — Programação Web**
(PUC-Campinas). Grupo **Prato Cheio** · Turma 101 · Luiz Fernando Rodrigues (RA 18218800).

> 2ª entrega — MVP em construção. Protótipo navegável + início do back-end.

## Stack

| Camada | Tecnologia |
|---|---|
| Front-end | React + TypeScript + Vite + TailwindCSS |
| Back-end / API | Node.js + NestJS (API REST) |
| Banco de dados | PostgreSQL + Prisma (ORM) |
| Autenticação | JWT com controle de acesso por perfil |
| Prototipagem/prints | Playwright |

## Estrutura

```
sobra-boa/
├── backend/            # API NestJS
│   ├── prisma/         # schema.prisma + seed
│   └── src/
│       ├── auth/       # cadastro, login, JWT, guard por perfil
│       ├── donations/  # criar e listar doações
│       └── prisma/
├── frontend/           # React + Vite + Tailwind (protótipo navegável)
│   └── src/pages/      # as 12 telas do MVP
├── docs/
│   ├── imagens/        # prints das telas, fluxo, Kanban
│   └── saida/          # documento da entrega (.docx/.pdf)
├── docker-compose.yml  # PostgreSQL
└── .env.example
```

## Perfis e funcionalidades (MVP)

- **Doador**: publica doações e confirma retiradas.
- **Entidade**: busca/reserva doações (após aprovação do admin).
- **Administrador**: aprova as entidades.

1. Cadastro e perfis de acesso
2. Publicação de doações
3. Busca e reserva (filtro por bairro e categoria)
4. Confirmação de retirada, histórico e painel de impacto

## Como rodar

Pré-requisitos: Node 18+, Docker.

```bash
# 1. Banco
cp .env.example .env
docker compose up -d db

# 2. Back-end
cd backend
npm install
npx prisma migrate dev --name init
npm run seed
npm run start:dev           # API em http://localhost:3000 · Swagger em /docs

# 3. Front-end (outro terminal)
cd ../frontend
npm install
npm run dev                 # http://localhost:5173
```

### Gerar os prints do protótipo

```bash
cd frontend
node scripts/capture.mjs    # salva em ../docs/imagens
```

## Status

- ✅ Ambiente, estrutura do repositório e docker-compose
- ✅ Protótipo navegável com as 12 telas (desktop e mobile)
- ✅ Schema Prisma + seed; módulos de autenticação (JWT) e de doações; Swagger
- ⏳ Reserva, confirmação de retirada e notificação por e-mail (próximas sprints)
