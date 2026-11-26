import { Body, Controller, Get, Post, UseGuards } from "@nestjs/common";
import { AuthGuard } from "@nestjs/passport";
import {
  ApiBearerAuth, ApiOperation, ApiProperty, ApiTags,
  ApiOkResponse, ApiCreatedResponse,
  ApiBadRequestResponse, ApiForbiddenResponse, ApiNotFoundResponse, ApiUnauthorizedResponse,
} from "@nestjs/swagger";
import { IsNotEmpty } from "class-validator";
import { Perfil } from "@prisma/client";
import { Roles } from "../auth/roles.decorator";
import { RolesGuard } from "../auth/roles.guard";
import { GetUser } from "../common/get-user.decorator";
import { ReservationsService } from "./reservations.service";

class CreateReservationDto {
  @ApiProperty({ description: "ID do lote (doação) a ser reservado", example: "uuid-da-doacao" })
  @IsNotEmpty()
  donationId!: string;
}

@ApiTags("reservations")
@Controller("reservations")
export class ReservationsController {
  constructor(private reservations: ReservationsService) {}

  @Post()
  @ApiBearerAuth()
  @UseGuards(AuthGuard("jwt"), RolesGuard)
  @Roles(Perfil.ENTIDADE)
  @ApiOperation({ summary: "Reserva um lote (perfil ENTIDADE aprovada)" })
  @ApiCreatedResponse({ description: "Reserva criada (lote → RESERVADA)" })
  @ApiBadRequestResponse({ description: "Lote indisponível ou entidade não cadastrada" })
  @ApiUnauthorizedResponse({ description: "Token ausente ou inválido" })
  @ApiForbiddenResponse({ description: "Entidade ainda não aprovada ou perfil inválido" })
  @ApiNotFoundResponse({ description: "Doação não encontrada" })
  criar(@GetUser() user: { id: string }, @Body() dto: CreateReservationDto) {
    return this.reservations.criar(user.id, dto.donationId);
  }

  @Get("mine")
  @ApiBearerAuth()
  @UseGuards(AuthGuard("jwt"), RolesGuard)
  @Roles(Perfil.ENTIDADE)
  @ApiOperation({ summary: "Lista as reservas da entidade autenticada" })
  @ApiOkResponse({ description: "Reservas da entidade" })
  @ApiUnauthorizedResponse({ description: "Token ausente ou inválido" })
  @ApiForbiddenResponse({ description: "Requer perfil ENTIDADE" })
  minhas(@GetUser() user: { id: string }) {
    return this.reservations.listarMinhas(user.id);
  }
}
