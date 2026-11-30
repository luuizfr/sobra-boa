import { BadRequestException, ForbiddenException, Injectable, Logger, NotFoundException } from "@nestjs/common";
import { PrismaService } from "../prisma/prisma.service";
import { MailService } from "../mail/mail.service";

@Injectable()
export class ReservationsService {
  private readonly logger = new Logger("ReservationsService");
  constructor(private prisma: PrismaService, private mail: MailService) {}

  /** Entidade aprovada reserva um lote DISPONIVEL (-> RESERVADA) e notifica o doador (RF07). */
  async criar(userId: string, donationId: string) {
    const entity = await this.prisma.entity.findUnique({ where: { userId } });
    if (!entity) throw new BadRequestException("Usuário não possui entidade cadastrada");
    if (entity.statusAprov !== "APROVADA") throw new ForbiddenException("Entidade ainda não aprovada pelo administrador");

    const doacao = await this.prisma.donation.findUnique({ where: { id: donationId } });
    if (!doacao) throw new NotFoundException("Doação não encontrada");
    if (doacao.status !== "DISPONIVEL") throw new BadRequestException("Este lote não está mais disponível");

    const reserva = await this.prisma.$transaction(async (tx) => {
      const r = await tx.reservation.create({ data: { donationId, entityId: entity.id } });
      await tx.donation.update({ where: { id: donationId }, data: { status: "RESERVADA" } });
      return r;
    });

    // RF07 — notifica o doador por e-mail (não bloqueia a reserva se falhar)
    try {
      const comDoador = await this.prisma.donation.findUnique({
        where: { id: donationId },
        include: { establishment: { include: { user: { select: { nome: true, email: true } } } } },
      });
      const u = comDoador?.establishment?.user;
      if (u?.email) {
        await this.mail.notificarReserva(u.email, u.nome, doacao.alimento, entity.razaoSocial);
      }
    } catch (e) {
      this.logger.warn("Não foi possível notificar o doador: " + (e as Error).message);
    }

    return reserva;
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
