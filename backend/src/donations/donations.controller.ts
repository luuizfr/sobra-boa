import { Body, Controller, Get, Param, Patch, Post, Query, UseGuards } from "@nestjs/common";
import { AuthGuard } from "@nestjs/passport";
import {
  ApiBearerAuth, ApiOperation, ApiTags,
  ApiOkResponse, ApiCreatedResponse,
  ApiBadRequestResponse, ApiForbiddenResponse, ApiNotFoundResponse, ApiUnauthorizedResponse,
} from "@nestjs/swagger";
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
  @ApiOkResponse({ description: "Lista de doações disponíveis" })
  listar(@Query("bairro") bairro?: string, @Query("categoria") categoria?: string) {
    return this.donations.listarDisponiveis({ bairro, categoria });
  }

  @Get("mine")
  @ApiBearerAuth()
  @UseGuards(AuthGuard("jwt"), RolesGuard)
  @Roles(Perfil.DOADOR)
  @ApiOperation({ summary: "Lista as doações do doador autenticado" })
  @ApiOkResponse({ description: "Doações do doador" })
  @ApiUnauthorizedResponse({ description: "Token ausente ou inválido" })
  @ApiForbiddenResponse({ description: "Requer perfil DOADOR" })
  minhas(@GetUser() user: { id: string }) {
    return this.donations.listarMinhas(user.id);
  }

  @Post()
  @ApiBearerAuth()
  @UseGuards(AuthGuard("jwt"), RolesGuard)
  @Roles(Perfil.DOADOR)
  @ApiOperation({ summary: "Cria uma doação (perfil DOADOR)" })
  @ApiCreatedResponse({ description: "Doação criada" })
  @ApiBadRequestResponse({ description: "Dados inválidos ou estabelecimento não cadastrado" })
  @ApiUnauthorizedResponse({ description: "Token ausente ou inválido" })
  @ApiForbiddenResponse({ description: "Requer perfil DOADOR" })
  criar(@GetUser() user: { id: string }, @Body() dto: CreateDonationDto) {
    return this.donations.criar(user.id, dto);
  }

  @Post("expirar")
  @ApiBearerAuth()
  @UseGuards(AuthGuard("jwt"), RolesGuard)
  @Roles(Perfil.ADMIN)
  @ApiOperation({ summary: "Expira os lotes vencidos agora (admin); também roda por agendamento a cada minuto" })
  @ApiOkResponse({ description: "Quantidade de lotes expirados" })
  @ApiUnauthorizedResponse({ description: "Token ausente ou inválido" })
  @ApiForbiddenResponse({ description: "Requer perfil ADMIN" })
  async expirar() {
    return { expirados: await this.donations.expirarVencidos() };
  }

  @Patch(":id/confirmar")
  @ApiBearerAuth()
  @UseGuards(AuthGuard("jwt"), RolesGuard)
  @Roles(Perfil.DOADOR)
  @ApiOperation({ summary: "Confirma a retirada de um lote reservado (perfil DOADOR)" })
  @ApiOkResponse({ description: "Retirada confirmada (lote → RETIRADA)" })
  @ApiBadRequestResponse({ description: "A doação precisa estar reservada" })
  @ApiUnauthorizedResponse({ description: "Token ausente ou inválido" })
  @ApiForbiddenResponse({ description: "Doação de outro estabelecimento ou perfil inválido" })
  @ApiNotFoundResponse({ description: "Doação não encontrada" })
  confirmar(@GetUser() user: { id: string }, @Param("id") id: string) {
    return this.donations.confirmarRetirada(user.id, id);
  }
}
