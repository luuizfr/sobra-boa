import { BadRequestException, ForbiddenException, Injectable, NotFoundException } from "@nestjs/common";
import { PrismaService } from "../prisma/prisma.service";
import { CreateDonationDto } from "./dto";

const EXPIRACAO_HORAS_PADRAO = Number(process.env.EXPIRACAO_HORAS ?? 48);

@Injectable()
export class DonationsService {
  constructor(private prisma: PrismaService) {}

  /** Lista doações DISPONIVEL, com filtro opcional por bairro e categoria. */
  listarDisponiveis(params: { bairro?: string; categoria?: string }) {
    return this.prisma.donation.findMany({
      where: {
        status: "DISPONIVEL",
        bairro: params.bairro || undefined,
        categoria: params.categoria || undefined,
      },
      orderBy: { createdAt: "desc" },
      include: { establishment: { select: { razaoSocial: true } } },
    });
  }

  async criar(userId: string, dto: CreateDonationDto) {
    const estab = await this.prisma.establishment.findUnique({ where: { userId } });
    if (!estab) throw new BadRequestException("Usuário não possui estabelecimento cadastrado");

    // Define quando o lote expira: valor informado ou padrão (agora + N horas)
    const expiraEm = dto.expiraEm
      ? new Date(dto.expiraEm)
      : new Date(Date.now() + EXPIRACAO_HORAS_PADRAO * 3600_000);

    return this.prisma.donation.create({ data: { ...dto, expiraEm, establishmentId: estab.id } });
  }

  async listarMinhas(userId: string) {
    const estab = await this.prisma.establishment.findUnique({ where: { userId } });
    if (!estab) return [];
    return this.prisma.donation.findMany({
      where: { establishmentId: estab.id },
      orderBy: { createdAt: "desc" },
      include: { reservation: { include: { entity: { select: { razaoSocial: true } } } } },
    });
  }

  /** Doador confirma a retirada do lote (RESERVADA -> RETIRADA). */
  async confirmarRetirada(userId: string, donationId: string) {
    const estab = await this.prisma.establishment.findUnique({ where: { userId } });
    const doacao = await this.prisma.donation.findUnique({ where: { id: donationId } });
    if (!doacao) throw new NotFoundException("Doação não encontrada");
    if (!estab || doacao.establishmentId !== estab.id) throw new ForbiddenException("Doação de outro estabelecimento");
    if (doacao.status !== "RESERVADA") throw new BadRequestException("A doação precisa estar reservada para confirmar a retirada");

    return this.prisma.$transaction(async (tx) => {
      await tx.reservation.updateMany({ where: { donationId }, data: { status: "RETIRADA" } });
      return tx.donation.update({ where: { id: donationId }, data: { status: "RETIRADA", retiradaEm: new Date() } });
    });
  }

  /** Expira lotes vencidos (DISPONIVEL ou RESERVADA com expiraEm no passado). */
  async expirarVencidos() {
    const r = await this.prisma.donation.updateMany({
      where: { status: { in: ["DISPONIVEL", "RESERVADA"] }, expiraEm: { lt: new Date() } },
      data: { status: "EXPIRADA" },
    });
    return r.count;
  }
}
