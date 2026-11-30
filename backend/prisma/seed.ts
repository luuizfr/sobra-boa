// Seed com dados FICTÍCIOS realistas para desenvolvimento/demonstração.
import { PrismaClient, Perfil, StatusAprovacao } from "@prisma/client";
import * as bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  // Limpa dados transacionais para o seed ser idempotente
  await prisma.reservation.deleteMany();
  await prisma.donation.deleteMany();

  const senhaHash = await bcrypt.hash("senha123", 10);

  // Administrador
  await prisma.user.upsert({
    where: { email: "admin@sobraboa.org" },
    update: {},
    create: { nome: "Administração Sobra Boa", email: "admin@sobraboa.org", senhaHash, perfil: Perfil.ADMIN },
  });

  // Doador + estabelecimento
  const doador = await prisma.user.upsert({
    where: { email: "contato@paonosso.com" },
    update: {},
    create: {
      nome: "Padaria Pão Nosso", email: "contato@paonosso.com", senhaHash, perfil: Perfil.DOADOR,
      establishment: {
        create: {
          razaoSocial: "Padaria Pão Nosso LTDA", cnpj: "11.111.111/0001-11",
          responsavel: "João Batista", telefone: "(19) 90000-0001",
          endereco: "Rua das Flores, 120", bairro: "Cambuí",
        },
      },
    },
    include: { establishment: true },
  });

  // Entidade aprovada
  const entidade = await prisma.user.upsert({
    where: { email: "contato@maosdadas.org" },
    update: {},
    create: {
      nome: "Casa de Apoio Mãos Dadas", email: "contato@maosdadas.org", senhaHash, perfil: Perfil.ENTIDADE,
      entity: {
        create: {
          razaoSocial: "Associação Mãos Dadas", cnpj: "22.222.222/0001-22",
          responsavel: "Marina Alves", telefone: "(19) 90000-0002",
          endereco: "Av. Central, 55", bairro: "Centro", statusAprov: StatusAprovacao.APROVADA,
        },
      },
    },
    include: { entity: true },
  });

  // Entidade pendente (para a tela do admin ter o que aprovar)
  await prisma.user.upsert({
    where: { email: "contato@semear.org" },
    update: {},
    create: {
      nome: "Banco de Alimentos Semear", email: "contato@semear.org", senhaHash, perfil: Perfil.ENTIDADE,
      entity: {
        create: {
          razaoSocial: "Banco de Alimentos Semear", cnpj: "33.333.333/0001-33",
          responsavel: "Rafael Souza", telefone: "(19) 90000-0003",
          endereco: "Rua do Campo, 900", bairro: "Taquaral", statusAprov: StatusAprovacao.PENDENTE,
        },
      },
    },
  });

  const estabId = doador.establishment!.id;

  // Doações DISPONÍVEIS (expiram em 2 dias)
  const em2Dias = new Date(Date.now() + 2 * 86400_000);
  const disponiveis = [
    { alimento: "Pães do dia (francês e caseiro)", categoria: "Pães e massas", quantidade: "~8 kg", pesoKg: 8, validade: "Hoje", conservacao: "Ambiente", bairro: "Cambuí", janelaInicio: "18:00", janelaFim: "20:00" },
    { alimento: "Bananas e maçãs fora do padrão", categoria: "Hortifrúti", quantidade: "~12 kg", pesoKg: 12, validade: "2 dias", conservacao: "Ambiente", bairro: "Taquaral", janelaInicio: "17:00", janelaFim: "19:00" },
    { alimento: "Marmitas de almoço não vendidas", categoria: "Refeição pronta", quantidade: "15 porções", pesoKg: 9, validade: "Hoje", conservacao: "Refrigerado", bairro: "Centro", janelaInicio: "15:00", janelaFim: "16:00" },
  ];
  for (const l of disponiveis) {
    await prisma.donation.create({ data: { ...l, expiraEm: em2Dias, establishmentId: estabId, status: "DISPONIVEL" } });
  }

  // Lote com a janela de retirada JÁ VENCIDA — o agendador o marcará como EXPIRADA
  await prisma.donation.create({
    data: {
      alimento: "Salgados assados (sobra de ontem)", categoria: "Pães e massas", quantidade: "~4 kg", pesoKg: 4,
      validade: "Ontem", conservacao: "Ambiente", bairro: "Centro", janelaInicio: "12:00", janelaFim: "14:00",
      expiraEm: new Date(Date.now() - 3600_000), establishmentId: estabId, status: "DISPONIVEL",
    },
  });

  // Uma doação já RETIRADA (histórico/impacto com dado real)
  const retirada = await prisma.donation.create({
    data: {
      alimento: "Pães integrais", categoria: "Pães e massas", quantidade: "~6 kg", pesoKg: 6,
      validade: "—", conservacao: "Ambiente", bairro: "Cambuí", janelaInicio: "18:00", janelaFim: "20:00",
      establishmentId: estabId, status: "RETIRADA", retiradaEm: new Date(),
    },
  });
  await prisma.reservation.create({
    data: { donationId: retirada.id, entityId: entidade.entity!.id, status: "RETIRADA" },
  });

  console.log("Seed concluído.");
}

main()
  .catch((e) => { console.error(e); process.exit(1); })
  .finally(async () => { await prisma.$disconnect(); });
