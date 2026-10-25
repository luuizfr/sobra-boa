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

## Status (3ª entrega — sistema operando)

- ✅ Front-end implementado e **integrado à API** (sem dados mockados)
- ✅ Back-end funcional: autenticação JWT por perfil, doações, reservas, aprovação de entidades e indicadores
- ✅ Banco consolidado (PostgreSQL): migration aplicada, 5 tabelas e relacionamentos — ver `docs/sql/schema.sql` e o MER/DER em `docs/imagens/entrega3/mer-der.png`
- ✅ Integração real comprovada: cadastro → publicação → reserva → confirmação de retirada gravando no banco
- ✅ Documentação da API (Swagger) em `/docs`
- ⏳ Próxima (entrega final): notificação por e-mail, expiração automática de lote e publicação (deploy)

### Endpoints principais
`POST /auth/register` · `POST /auth/login` · `GET /auth/me` · `GET /donations` · `POST /donations` ·
`GET /donations/mine` · `PATCH /donations/:id/confirmar` · `POST /reservations` · `GET /reservations/mine` ·
`GET /entities` · `PATCH /entities/:id/aprovar` · `GET /stats`

Contas de teste (seed) — senha `senha123`: `contato@paonosso.com` (doador), `contato@maosdadas.org` (entidade), `admin@sobraboa.org` (admin).
