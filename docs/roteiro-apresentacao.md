# Roteiro de apresentação — Sobra Boa (2ª entrega)

**Grupo Prato Cheio · Luiz Fernando Rodrigues (RA 18218800) · Turma 101**
Ordem: **protótipo → planejamento → implementação** · Tempo-alvo: 3–5 min.

---

## Fala (3–5 minutos)

**Abertura (20s).**
"Boa noite, professor. Eu sou o Luiz, do grupo Prato Cheio, e vou apresentar o **Sobra Boa** — uma aplicação web que conecta estabelecimentos com sobra de alimento a entidades sociais da mesma cidade, para que comida boa não vire lixo. É a evolução da ideia da 1ª entrega."

**1. Protótipo (≈1min30).**
"Comecei pelo protótipo, que é o próprio front-end navegável, em React, com foco Web responsivo. Esta é a **tela inicial**, com os dois caminhos — ‘Sou estabelecimento’ e ‘Sou entidade’ — e um contador de impacto em quilos. A identidade visual passa alimento, cuidado e confiança: tigela, broto em âmbar e verde de sustentabilidade.
O fluxo principal aparece em três perfis: o **doador publica** uma doação informando alimento, validade e janela de retirada; a **entidade**, depois de aprovada pelo administrador, encontra a doação filtrando por bairro e categoria e **reserva**; e a retirada é **confirmada**, com tudo registrado. No fim, o histórico mostra os quilos resgatados. São 12 telas, todas funcionando em desktop e celular."

**2. Planejamento (≈1min).**
"Para caber no semestre, organizei o trabalho com **Scrum e Kanban**. O Product Backlog tem as histórias derivadas das quatro funcionalidades, priorizadas por MoSCoW e estimadas em story points, divididas em sprints de uma semana. O **Kanban está no GitHub Projects**, com as colunas A Fazer, Em Andamento e Concluído e limite de trabalho em progresso. Como sou o único integrante, acumulo os papéis de Product Owner, Scrum Master e desenvolvedor, com ritos semanais enxutos."

**3. Implementação (≈1min).**
"A construção já começou. O repositório está estruturado com back-end em **NestJS**, banco **PostgreSQL com Prisma** e front-end em React. Já implementei o modelo de dados, a **autenticação com JWT e controle por perfil**, e o módulo de doações (criar e listar), com a documentação da API no **Swagger**. O que falta — reserva, e-mail de aviso e confirmação de retirada — está planejado para as próximas sprints."

**Fecho (15s).**
"Resumindo: a ideia da 1ª entrega virou um protótipo navegável, um planejamento ágil real e o início do sistema. O valor principal é a **sustentabilidade** — transformar resíduo em alimento para quem precisa. Obrigado, posso mostrar o que quiserem em detalhe."

---

## O que mostrar na demo

1. **Protótipo rodando** (`npm run dev`, http://localhost:5173):
   - Tela inicial → botão "Sou entidade" → cadastro → tela "aguardando aprovação".
   - Login → **painel do doador** → **publicar doação**.
   - **Doações disponíveis** com filtros → **detalhe do lote** → reservar.
   - **Histórico e painel de impacto** (gráfico de kg por mês).
   - Redimensionar a janela para mostrar a **versão no celular**.
2. **GitHub**: o repositório, o **Projects (Kanban)** com as issues nas colunas e o **git log**.
3. **Back-end** (se pedirem): `schema.prisma` e o **Swagger** em `/docs`.

> Dica: deixar o `npm run dev` já aberto antes de começar, e a aba do GitHub Projects carregada.

---

## 5 perguntas prováveis do professor (com respostas)

**1. "O sistema já está funcional de ponta a ponta?"**
Ainda não — e nesta fase não precisa. O protótipo das 12 telas está navegável e o back-end já tem banco de dados, autenticação por perfil e o módulo de doações. Reserva, e-mail e confirmação de retirada estão nas próximas sprints (Kanban em "A Fazer"). Há evidências concretas do início da implementação.

**2. "Os números do painel (1.248 kg etc.) são reais?"**
Não, são **dados fictícios de demonstração** (seed), só para ilustrar as telas — estão marcados como ilustrativos no próprio protótipo e no documento. Nenhum dado inventado foi usado como fato do projeto; os números reais só existirão quando o fluxo de retirada estiver gravando no banco.

**3. "Por que Web e não aplicativo mobile?"**
Porque uma aplicação web responsiva roda no navegador do celular e do computador sem instalação, facilita a adesão de funcionários e voluntários, usa um único código para os três perfis e está alinhada à disciplina de Programação Web. Isso já estava justificado na 1ª entrega.

**4. "Como o Scrum funciona com um integrante só?"**
Acumulo os três papéis: como Product Owner priorizo o backlog; como Scrum Master garanto os ritos (planning, review e retrospectiva semanais) e removo impedimentos; como desenvolvedor implemento. Para manter foco, uso um limite de WIP de 2 itens em "Em Andamento".

**5. "Qual a stack e por que essas tecnologias?"**
React + TypeScript no front, NestJS no back (API REST), PostgreSQL com Prisma e autenticação JWT. São tecnologias que já domino (reduz risco), adequadas a um CRUD com controle de acesso por perfil, e o Prisma acelera a modelagem do banco — tudo coerente com o MVP previsto para o semestre.

**Bônus — "Como garante que duas entidades não peguem o mesmo lote?"**
Cada doação tem um status (disponível → reservada → retirada). Ao reservar, o lote vira "reservada" e deixa de aparecer para as demais; a reserva é 1-para-1 com a doação no modelo de dados (relação única).
