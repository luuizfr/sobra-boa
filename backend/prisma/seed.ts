// Seed com dados FICTÍCIOS realistas para desenvolvimento/demonstração.
import { PrismaClient, Perfil, StatusAprovacao } from "@prisma/client";
import * as bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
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

  // Entidade (aprovada) + entidade (pendente)
  await prisma.user.upsert({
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
  });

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

  // Doações de exemplo
  const estabId = doador.establishment!.id;
  const lotes = [
    { alimento: "Pães do dia (francês e caseiro)", categoria: "Pães e massas", quantidade: "~8 kg", validade: "Hoje", conservacao: "Ambiente", bairro: "Cambuí", janelaInicio: "18:00", janelaFim: "20:00" },
    { alimento: "Bananas e maçãs fora do padrão", categoria: "Hortifrúti", quantidade: "~12 kg", validade: "2 dias", conservacao: "Ambiente", bairro: "Taquaral", janelaInicio: "17:00", janelaFim: "19:00" },
    { alimento: "Marmitas de almoço não vendidas", categoria: "Refeição pronta", quantidade: "15 porções", validade: "Hoje", conservacao: "Refrigerado", bairro: "Centro", janelaInicio: "15:00", janelaFim: "16:00" },
  ];
  for (const l of lotes) {
    await prisma.donation.create({ data: { ...l, establishmentId: estabId, status: "DISPONIVEL" } });
  }

  console.log("Seed concluído.");
}

main()
  .catch((e) => { console.error(e); process.exit(1); })
  .finally(async () => { await prisma.$disconnect(); });
