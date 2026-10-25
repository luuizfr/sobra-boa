import { Body, Controller, Get, Param, Patch, Post, Query, UseGuards } from "@nestjs/common";
import { AuthGuard } from "@nestjs/passport";
import { ApiBearerAuth, ApiOperation, ApiTags } from "@nestjs/swagger";
import { Perfil } from "@prisma/client";
import { Roles } from "../auth/roles.decorator";
import { RolesGuard } from "../auth/roles.guard";
import { GetUser } from "../common/get-user.decorator";
import { DonationsService } from "./donations.service";
import { CreateDonationDto } from "./dto";

@ApiTags("donations")
@Controller("donations")
export class DonationsController {
  constructor(private donations: DonationsService) {}

  @Get()
  @ApiOperation({ summary: "Lista doações disponíveis (filtro por bairro e categoria)" })
  listar(@Query("bairro") bairro?: string, @Query("categoria") categoria?: string) {
    return this.donations.listarDisponiveis({ bairro, categoria });
  }

  @Get("mine")
  @ApiBearerAuth()
  @UseGuards(AuthGuard("jwt"), RolesGuard)
  @Roles(Perfil.DOADOR)
  @ApiOperation({ summary: "Lista as doações do doador autenticado" })
  minhas(@GetUser() user: { id: string }) {
    return this.donations.listarMinhas(user.id);
  }

  @Post()
  @ApiBearerAuth()
  @UseGuards(AuthGuard("jwt"), RolesGuard)
  @Roles(Perfil.DOADOR)
  @ApiOperation({ summary: "Cria uma doação (perfil DOADOR)" })
  criar(@GetUser() user: { id: string }, @Body() dto: CreateDonationDto) {
    return this.donations.criar(user.id, dto);
  }

  @Patch(":id/confirmar")
  @ApiBearerAuth()
  @UseGuards(AuthGuard("jwt"), RolesGuard)
  @Roles(Perfil.DOADOR)
  @ApiOperation({ summary: "Confirma a retirada de um lote reservado (perfil DOADOR)" })
  confirmar(@GetUser() user: { id: string }, @Param("id") id: string) {
    return this.donations.confirmarRetirada(user.id, id);
  }
}
