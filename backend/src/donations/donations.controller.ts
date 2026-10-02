import { Body, Controller, Get, Post, Query, UseGuards } from "@nestjs/common";
import { AuthGuard } from "@nestjs/passport";
import { ApiBearerAuth, ApiOperation, ApiTags } from "@nestjs/swagger";
import { Perfil } from "@prisma/client";
import { Roles } from "../auth/roles.decorator";
import { RolesGuard } from "../auth/roles.guard";
import { DonationsService } from "./donations.service";
import { CreateDonationDto } from "./dto";

@ApiTags("donations")
@Controller("donations")
export class DonationsController {
  constructor(private donations: DonationsService) {}

  @Get()
  @ApiOperation({ summary: "Lista doações disponíveis (filtro por bairro e categoria)" })
  listar(@Query("bairro") bairro?: string, @Query("categoria") categoria?: string) {
    return this.donations.listar({ bairro, categoria });
  }

  @Post()
  @ApiBearerAuth()
  @UseGuards(AuthGuard("jwt"), RolesGuard)
  @Roles(Perfil.DOADOR)
  @ApiOperation({ summary: "Cria uma doação (apenas perfil DOADOR)" })
  criar(@Body() dto: CreateDonationDto) {
    return this.donations.criar(dto);
  }
}
