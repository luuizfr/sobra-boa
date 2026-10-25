import { Injectable, NotFoundException } from "@nestjs/common";
import { StatusAprovacao } from "@prisma/client";
import { PrismaService } from "../prisma/prisma.service";

@Injectable()
export class EntitiesService {
  constructor(private prisma: PrismaService) {}

  listar(status?: StatusAprovacao) {
    return this.prisma.entity.findMany({
      where: { statusAprov: status || undefined },
      orderBy: { createdAt: "desc" },
      include: { user: { select: { email: true } } },
    });
  }

  async definirStatus(id: string, status: StatusAprovacao) {
    const entity = await this.prisma.entity.findUnique({ where: { id } });
    if (!entity) throw new NotFoundException("Entidade não encontrada");
    return this.prisma.entity.update({ where: { id }, data: { statusAprov: status } });
  }

  async minhaEntidade(userId: string) {
    return this.prisma.entity.findUnique({ where: { userId } });
  }
}
