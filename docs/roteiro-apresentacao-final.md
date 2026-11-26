# Roteiro — Apresentação Final · Sobra Boa

**Grupo Prato Cheio · Luiz Fernando Rodrigues (RA 18218800) · Turma 101 · 03–04/12/2026**
Duração-alvo: **8–10 min** de fala + perguntas. Ordem: problema → demo → arquitetura/decisões → banco → integração/qualidade → pendências → perguntas.

---

## 0. Antes de começar (checklist de 2 minutos)
- [ ] Dar **duplo clique em `iniciar-sobra-boa.bat`** (sobe Docker/banco + API + front e abre o navegador).
- [ ] (Opcional) rodar **`resetar-dados.bat`** para começar com os dados limpos.
- [ ] Deixar abas abertas: **app** (localhost:5173), **Swagger** (localhost:3000/docs), **GitHub** (repo + Projects/Kanban).
- [ ] Logins à mão (senha `senha123`): doador `contato@paonosso.com` · entidade `contato@maosdadas.org` · admin `admin@sobraboa.org`.
- [ ] Testar 1 vez o fluxo antes de apresentar.

---

## 1. Abertura (30s)
"Boa noite, professor. Sou o Luiz, do grupo Prato Cheio. Vou apresentar o **Sobra Boa** — uma aplicação web que conecta estabelecimentos com sobra de alimento a entidades sociais da mesma cidade, para que **comida boa não vire lixo**. Vou mostrar o sistema funcionando, a arquitetura e as decisões técnicas."

## 2. O problema e a solução (1 min)
- **Problema:** padarias, mercados e restaurantes descartam todo dia alimento ainda bom, por **falta de coordenação** com quem precisa; como é perecível e aparece no fim do expediente, atrasou, foi pro lixo.
- **Público:** estabelecimentos doadores e entidades (ONGs, bancos de alimentos, cozinhas comunitárias); beneficiários indiretos são as famílias atendidas.
- **Setor/ODS:** Terceiro Setor; ODS **2 (Fome Zero)** e **12 (Consumo responsável)**. Amparado pela **Lei 14.016/2020**.
- **Valor principal:** Sustentabilidade — transformar resíduo em alimento.
- "A solução registra cada doação do início ao fim: **disponível → reservada → retirada**, medindo o impacto em quilos."

## 3. Demonstração ao vivo (3–4 min) — o coração da apresentação
> Narre a cada passo "isto está saindo do navegador, indo na API e gravando no banco".

1. **Tela inicial** — mostrar o contador ("já resgatamos X kg") e dizer que **vem de dados reais** do banco (endpoint `/stats`).
2. **Cadastro** — abrir "Criar conta"; digitar no CNPJ pra mostrar a **máscara e validação** (só dígitos, formata sozinho).
3. **Login como doador** → **Publicar doação** (preencher alimento, peso, janela) → aparece no painel = **gravou no banco**.
4. **Sair → login como entidade** → **Doações disponíveis** (filtra por bairro/categoria) → abrir o lote → **Reservar** → vira "reservada" e some da lista das outras.
5. **Sair → login como doador** → **Confirmar retirada** (mostra "reservado por Casa Mãos Dadas") → confirma.
6. **Sair → login como admin** → **Aprovar entidades** (tem a "Banco de Alimentos Semear" pendente) → aprovar.
7. **Painel de impacto** — indicadores reais atualizando.
8. **Swagger** (localhost:3000/docs) — mostrar que a API é documentada, com **sucesso e erros** por rota.

> Frase-chave: "Tudo que mostrei foi o **front-end consumindo a API**, que **acessa o PostgreSQL** — integração real entre as três camadas."

## 4. Arquitetura e decisões técnicas (2–3 min) — *por que essas ferramentas, e não outras*
Mostrar o diagrama de **arquitetura em 3 camadas**: Navegador (React) ⇄ API REST (NestJS, JWT) ⇄ PostgreSQL (via Prisma), com o banco em Docker.

### Front-end
- **React + TypeScript + Vite + TailwindCSS.**
  - **Por que React?** Maior ecossistema, componentização e reuso; é o que o grupo domina → menor risco. *Por que não Angular?* Mais pesado e curva de aprendizado maior para o tamanho do projeto. *Por que não Vue?* Bom, mas com menos material/vagas na região; React entrega o mesmo com mais apoio.
  - **Por que Vite?** Build e recarregamento muito rápidos. *Por que não Create React App?* Está **descontinuado** e é lento.
  - **Por que TypeScript?** Tipagem pega erros antes de rodar e conversa com os tipos da API. *Por que não JS puro?* Mais erros em tempo de execução.
  - **Por que Tailwind?** Estilização rápida e responsiva sem arquivos de CSS gigantes. *Por que não Bootstrap?* Deixa tudo com a mesma cara; o Tailwind dá mais controle visual.

### Back-end
- **Node.js + NestJS (API REST).**
  - **Por que NestJS?** Já vem estruturado (módulos, controllers, services, injeção de dependência), com **guards** de autorização e **Swagger** integrados — organização que o Express puro não dá de graça. *Por que não Express sozinho?* Teria que montar toda a estrutura na mão. *Por que não Django/Spring?* Outra linguagem — manter **o mesmo JavaScript/TypeScript no front e no back** aumenta a produtividade e reaproveita conhecimento.
  - **Por que REST (e não GraphQL)?** O sistema é um CRUD com poucas entidades; REST é mais simples e suficiente. GraphQL agregaria complexidade sem necessidade.

### Banco de dados
- **PostgreSQL + Prisma (ORM).**
  - **Por que um banco relacional?** O domínio é **fortemente relacional**: usuário, estabelecimento, entidade, doação e reserva se ligam com integridade (chaves estrangeiras) e a reserva exige **transação** (o lote vira "reservada" e a reserva é criada junto, tudo ou nada). *Por que não MongoDB (NoSQL)?* Encaixaria mal — perderíamos integridade referencial e transações ACID, que são justamente o que garante que **duas entidades não reservem o mesmo lote**.
  - **Por que PostgreSQL?** Robusto, gratuito, padrão de mercado e ótimo com tipos/en;ums. *Por que não MySQL?* Também serviria; escolhemos Postgres pela robustez e por já ser domínio do grupo.
  - **Por que Prisma?** ORM **type-safe**, com **migrations versionadas** (histórico do banco em SQL) e menos SQL manual. *Por que não SQL puro?* Mais trabalho e mais chance de erro. *Por que não TypeORM/Sequelize?* Prisma tem experiência de desenvolvimento mais moderna e migrations mais claras.

### Autenticação e infraestrutura
- **JWT (JSON Web Token).** *Por que não sessão/cookie no servidor?* JWT é **stateless**, combina com API REST + SPA e facilita o **controle por perfil** (doador/entidade/admin) via guards. Senha guardada com **hash (bcrypt)**, nunca em texto.
- **Docker (PostgreSQL).** Sobe o banco igual em qualquer máquina, sem instalar Postgres manualmente — ambiente reproduzível.
- **Git/GitHub + GitHub Projects (Kanban).** Versionamento e planejamento ágil; o histórico de commits é evidência da evolução.

## 5. Banco de dados (1 min)
- Mostrar o **MER/DER**: 5 tabelas (User, Establishment, Entity, Donation, Reservation) com PK/FK/UK.
- **Migrations versionadas** (script SQL em `docs/sql/schema.sql`) + **seed** com dados de teste.
- (Se quiser impressionar) rodar no terminal: `docker exec sobra-boa-db psql -U sobraboa -d sobraboa -c "\dt"` para mostrar as tabelas reais.

## 6. Integração e qualidade (1 min)
- **Integração real:** cada ação da demo percorreu front → API → banco.
- **Segurança:** JWT + autorização por perfil; senha com hash; entidade só reserva depois de aprovada.
- **Tratamento de erros:** a API devolve códigos e motivos corretos (401/403/404/400/409) e **não quebra** — o NestJS isola cada requisição. Tudo documentado no Swagger (sucesso **e** erros).
- **Validação de entrada:** DTOs validam os dados; o cadastro tem máscara e exige CNPJ completo.

## 7. Pendências e evolução (30s)
"O núcleo está pronto e integrado. Para evolução ficam: **notificação por e-mail** na reserva, **expiração automática** de lote, **deploy** online e **testes automatizados**." (São melhorias, não o essencial.)

## 8. Encerramento (20s)
"Resumindo: o Sobra Boa saiu da ideia para um sistema **funcionando de ponta a ponta**, com decisões técnicas justificadas e foco em um valor real — **reduzir desperdício e levar comida a quem precisa**. Obrigado! Posso responder às perguntas."

---

## Perguntas prováveis do professor (com respostas)

**1. "Como vocês garantem que duas entidades não reservem o mesmo lote?"**
Cada doação tem um status (disponível → reservada). A reserva é feita dentro de uma **transação** no banco e há uma relação **1:1** (a coluna `donationId` da reserva é única). Então o banco impede, por construção, duas reservas no mesmo lote; e ele some da lista das outras entidades na hora.

**2. "Por que web e não um aplicativo mobile?"**
Uma web app responsiva roda no navegador do celular e do computador **sem instalação**, atende os três perfis com um único código e não depende de loja de apps — além de ser o foco da disciplina de Programação Web.

**3. "Por que PostgreSQL e não MongoDB?"**
Porque os dados são **muito relacionados** e precisamos de **integridade referencial e transações** (ex.: a reserva). Um banco NoSQL como o Mongo encaixaria mal nesse cenário e tornaria mais difícil garantir consistência.

**4. "O que é o Prisma e por que usar um ORM?"**
É um ORM: a gente descreve o modelo e ele gera o acesso ao banco de forma **tipada**, cria as **migrations** (o SQL versionado) e evita escrever SQL repetitivo e sujeito a erro. Dá produtividade e segurança de tipos junto com o TypeScript.

**5. "Como funciona a autenticação e o controle de acesso?"**
Login com e-mail e senha (guardada com **hash**); o servidor devolve um **JWT**. Cada requisição protegida manda esse token; um **guard** confere o perfil (doador/entidade/admin) e libera só o que aquele perfil pode fazer.

**6. "Se o banco cair, o sistema quebra?"**
Não derruba o processo: a API responde com erro **500** controlado e volta a funcionar quando o banco retorna. Erros de regra de negócio (ex.: entidade não aprovada) viram **403/400** com mensagem clara — mostrei no Swagger.

**7. "Por que NestJS e não Express puro?"**
O NestJS já traz estrutura (módulos, injeção de dependência), **guards** de autorização e **Swagger** prontos. Com Express teríamos que montar tudo isso manualmente; o Nest organiza melhor e escala.

**8. "O que ainda falta para considerar o projeto 100% completo?"**
Notificação por e-mail, expiração automática de lote, publicação (deploy) e testes automatizados — já mapeados como próximos passos. O fluxo principal já funciona de ponta a ponta.

---

## Dicas finais
- **Rode o `iniciar-sobra-boa.bat` alguns minutos antes** e confira que abre tudo.
- Fale com calma; se travar algo, use o Swagger para mostrar a API respondendo.
- Tenha o **repositório** e o **Kanban** abertos — contam como evidência de organização.
- Se bagunçar os dados testando, rode `resetar-dados.bat` para voltar ao estado limpo.
