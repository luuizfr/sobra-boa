import { Injectable } from "@nestjs/common";
import { PrismaService } from "../prisma/prisma.service";
import { CreateDonationDto } from "./dto";

@Injectable()
export class DonationsService {
  constructor(private prisma: PrismaService) {}

  // Lista doações; por padrão só as DISPONIVEL (tela da entidade),
  // com filtro opcional por bairro e categoria.
  listar(params: { bairro?: string; categoria?: string }) {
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

  criar(dto: CreateDonationDto) {
    return this.prisma.donation.create({ data: { ...dto, status: "DISPONIVEL" } });
  }
}
