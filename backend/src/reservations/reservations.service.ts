import { BadRequestException, ForbiddenException, Injectable, NotFoundException } from "@nestjs/common";
import { PrismaService } from "../prisma/prisma.service";

@Injectable()
export class ReservationsService {
  constructor(private prisma: PrismaService) {}

  /** Entidade aprovada reserva um lote DISPONIVEL (-> RESERVADA). */
  async criar(userId: string, donationId: string) {
    const entity = await this.prisma.entity.findUnique({ where: { userId } });
    if (!entity) throw new BadRequestException("Usuário não possui entidade cadastrada");
    if (entity.statusAprov !== "APROVADA") throw new ForbiddenException("Entidade ainda não aprovada pelo administrador");

    const doacao = await this.prisma.donation.findUnique({ where: { id: donationId } });
    if (!doacao) throw new NotFoundException("Doação não encontrada");
    if (doacao.status !== "DISPONIVEL") throw new BadRequestException("Este lote não está mais disponível");

    return this.prisma.$transaction(async (tx) => {
      const reserva = await tx.reservation.create({ data: { donationId, entityId: entity.id } });
      await tx.donation.update({ where: { id: donationId }, data: { status: "RESERVADA" } });
      return reserva;
    });
  }

  async listarMinhas(userId: string) {
    const entity = await this.prisma.entity.findUnique({ where: { userId } });
    if (!entity) return [];
    return this.prisma.reservation.findMany({
      where: { entityId: entity.id },
      orderBy: { createdAt: "desc" },
      include: { donation: { include: { establishment: { select: { razaoSocial: true } } } } },
    });
  }
}
