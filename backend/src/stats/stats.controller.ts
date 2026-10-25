import { Controller, Get } from "@nestjs/common";
import { ApiOperation, ApiTags } from "@nestjs/swagger";
import { PrismaService } from "../prisma/prisma.service";

@ApiTags("stats")
@Controller("stats")
export class StatsController {
  constructor(private prisma: PrismaService) {}

  @Get()
  @ApiOperation({ summary: "Indicadores de impacto (dados reais do banco)" })
  async stats() {
    const [doacoes, retiradas, entidades, estabelecimentos, somaKg] = await Promise.all([
      this.prisma.donation.count(),
      this.prisma.donation.count({ where: { status: "RETIRADA" } }),
      this.prisma.entity.count({ where: { statusAprov: "APROVADA" } }),
      this.prisma.establishment.count(),
      this.prisma.donation.aggregate({ where: { status: "RETIRADA" }, _sum: { pesoKg: true } }),
    ]);
    return {
      kgResgatados: Math.round(somaKg._sum.pesoKg ?? 0),
      doacoes,
      retiradas,
      entidades,
      estabelecimentos,
    };
  }
}
