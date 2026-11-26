import { Controller, Get, Param, Patch, Query, UseGuards } from "@nestjs/common";
import { AuthGuard } from "@nestjs/passport";
import {
  ApiBearerAuth, ApiOperation, ApiTags,
  ApiOkResponse, ApiForbiddenResponse, ApiNotFoundResponse, ApiUnauthorizedResponse,
} from "@nestjs/swagger";
import { Perfil, StatusAprovacao } from "@prisma/client";
import { Roles } from "../auth/roles.decorator";
import { RolesGuard } from "../auth/roles.guard";
import { EntitiesService } from "./entities.service";

@ApiTags("entities")
@ApiBearerAuth()
@ApiUnauthorizedResponse({ description: "Token ausente ou inválido" })
@ApiForbiddenResponse({ description: "Requer perfil ADMIN" })
@UseGuards(AuthGuard("jwt"), RolesGuard)
@Controller("entities")
export class EntitiesController {
  constructor(private entities: EntitiesService) {}

  @Get()
  @Roles(Perfil.ADMIN)
  @ApiOperation({ summary: "Lista entidades (admin); use ?status=PENDENTE" })
  @ApiOkResponse({ description: "Lista de entidades" })
  listar(@Query("status") status?: StatusAprovacao) {
    return this.entities.listar(status);
  }

  @Patch(":id/aprovar")
  @Roles(Perfil.ADMIN)
  @ApiOperation({ summary: "Aprova uma entidade (admin)" })
  @ApiOkResponse({ description: "Entidade aprovada" })
  @ApiNotFoundResponse({ description: "Entidade não encontrada" })
  aprovar(@Param("id") id: string) {
    return this.entities.definirStatus(id, "APROVADA");
  }

  @Patch(":id/recusar")
  @Roles(Perfil.ADMIN)
  @ApiOperation({ summary: "Recusa uma entidade (admin)" })
  @ApiOkResponse({ description: "Entidade recusada" })
  @ApiNotFoundResponse({ description: "Entidade não encontrada" })
  recusar(@Param("id") id: string) {
    return this.entities.definirStatus(id, "RECUSADA");
  }
}
