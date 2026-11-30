import { INestApplication, ValidationPipe } from "@nestjs/common";
import { Test } from "@nestjs/testing";
import request from "supertest";
import { AppModule } from "../src/app.module";
import { PrismaService } from "../src/prisma/prisma.service";

/**
 * Testes de integração (e2e) do fluxo principal do Sobra Boa.
 * Cobrem: autenticação, aprovação de entidade, publicação de doação,
 * reserva, BLOQUEIO de reserva por entidade não aprovada, confirmação de
 * retirada, notificação por e-mail e alteração dos indicadores (/stats).
 *
 * Cada execução cria usuários com e-mail único e limpa os dados no final.
 */
describe("Sobra Boa — fluxo principal (e2e)", () => {
  let app: INestApplication;
  let prisma: PrismaService;
  const run = Date.now();
  const dominio = `e2e${run}.test`;

  // dados de teste
  const doador = { nome: "Padaria E2E", email: `doador${run}@${dominio}`, senha: "senha123", perfil: "DOADOR", razaoSocial: "Padaria E2E LTDA", cnpj: `${run}-D`, responsavel: "Teste", endereco: "Rua 1", bairro: "Centro" };
  const entidadeOk = { nome: "ONG E2E", email: `ong${run}@${dominio}`, senha: "senha123", perfil: "ENTIDADE", razaoSocial: "ONG E2E", cnpj: `${run}-E1`, responsavel: "Teste", endereco: "Rua 2", bairro: "Centro" };
  const entidadeNaoAprovada = { nome: "ONG E2E 2", email: `ong2_${run}@${dominio}`, senha: "senha123", perfil: "ENTIDADE", razaoSocial: "ONG E2E 2", cnpj: `${run}-E2`, responsavel: "Teste", endereco: "Rua 3", bairro: "Centro" };

  let tokenDoador = "";
  let tokenEntidadeOk = "";
  let tokenEntidadeNaoAprovada = "";
  let tokenAdmin = "";
  let donationId = "";
  const PESO = 5;

  beforeAll(async () => {
    const moduleRef = await Test.createTestingModule({ imports: [AppModule] }).compile();
    app = moduleRef.createNestApplication();
    app.useGlobalPipes(new ValidationPipe({ whitelist: true, transform: true }));
    await app.init();
    prisma = app.get(PrismaService);
  });

  afterAll(async () => {
    // limpeza dos dados criados neste run
    const users = await prisma.user.findMany({ where: { email: { contains: `@${dominio}` } }, include: { establishment: true, entity: true } });
    const estabIds = users.map((u) => u.establishment?.id).filter(Boolean) as string[];
    const entIds = users.map((u) => u.entity?.id).filter(Boolean) as string[];
    await prisma.reservation.deleteMany({ where: { entityId: { in: entIds } } });
    await prisma.donation.deleteMany({ where: { establishmentId: { in: estabIds } } });
    await prisma.entity.deleteMany({ where: { id: { in: entIds } } });
    await prisma.establishment.deleteMany({ where: { id: { in: estabIds } } });
    await prisma.user.deleteMany({ where: { id: { in: users.map((u) => u.id) } } });
    await app.close();
  });

  const http = () => request(app.getHttpServer());

  it("1. cadastra e autentica o doador (JWT)", async () => {
    const r = await http().post("/auth/register").send(doador).expect(201);
    expect(r.body.access_token).toBeDefined();
    tokenDoador = r.body.access_token;
  });

  it("2. cadastra as entidades (nascem PENDENTES)", async () => {
    const r1 = await http().post("/auth/register").send(entidadeOk).expect(201);
    tokenEntidadeOk = r1.body.access_token;
    const r2 = await http().post("/auth/register").send(entidadeNaoAprovada).expect(201);
    tokenEntidadeNaoAprovada = r2.body.access_token;
  });

  it("3. login do administrador (seed)", async () => {
    const r = await http().post("/auth/login").send({ email: "admin@sobraboa.org", senha: "senha123" }).expect(200);
    tokenAdmin = r.body.access_token;
  });

  it("4. admin aprova a entidade", async () => {
    const lista = await http().get("/entities").set("Authorization", `Bearer ${tokenAdmin}`).expect(200);
    const alvo = lista.body.find((e: any) => e.cnpj === entidadeOk.cnpj);
    expect(alvo).toBeDefined();
    await http().patch(`/entities/${alvo.id}/aprovar`).set("Authorization", `Bearer ${tokenAdmin}`).expect(200);
  });

  it("5. doador publica uma doação", async () => {
    const r = await http().post("/donations").set("Authorization", `Bearer ${tokenDoador}`)
      .send({ alimento: "Lote E2E", categoria: "Pães e massas", quantidade: "~5 kg", pesoKg: PESO, validade: "Hoje", conservacao: "Ambiente", bairro: "Centro", janelaInicio: "18:00", janelaFim: "20:00" })
      .expect(201);
    donationId = r.body.id;
    expect(r.body.status).toBe("DISPONIVEL");
  });

  it("6. BLOQUEIA reserva por entidade NÃO aprovada (403)", async () => {
    await http().post("/reservations").set("Authorization", `Bearer ${tokenEntidadeNaoAprovada}`).send({ donationId }).expect(403);
  });

  it("7. entidade aprovada reserva o lote (vira RESERVADA)", async () => {
    await http().post("/reservations").set("Authorization", `Bearer ${tokenEntidadeOk}`).send({ donationId }).expect(201);
    const doacao = await prisma.donation.findUnique({ where: { id: donationId } });
    expect(doacao?.status).toBe("RESERVADA");
  });

  it("8. notifica o doador por e-mail (RF07)", async () => {
    const r = await http().get("/mail").expect(200);
    const enviado = r.body.find((m: any) => m.para === doador.email);
    expect(enviado).toBeDefined();
  });

  it("9. confirmação de retirada altera os indicadores (/stats)", async () => {
    const antes = (await http().get("/stats").expect(200)).body;
    await http().patch(`/donations/${donationId}/confirmar`).set("Authorization", `Bearer ${tokenDoador}`).expect(200);
    const depois = (await http().get("/stats").expect(200)).body;
    expect(depois.retiradas).toBe(antes.retiradas + 1);
    expect(depois.kgResgatados).toBe(antes.kgResgatados + PESO);
  });
});
