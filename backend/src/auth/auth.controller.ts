import { Body, Controller, Get, HttpCode, Post, UseGuards } from "@nestjs/common";
import { AuthGuard } from "@nestjs/passport";
import {
  ApiBearerAuth, ApiOperation, ApiTags,
  ApiOkResponse, ApiCreatedResponse,
  ApiBadRequestResponse, ApiConflictResponse, ApiUnauthorizedResponse,
} from "@nestjs/swagger";
import { AuthService } from "./auth.service";
import { LoginDto, RegisterDto } from "./dto";
import { GetUser } from "../common/get-user.decorator";

@ApiTags("auth")
@Controller("auth")
export class AuthController {
  constructor(private auth: AuthService) {}

  @Post("register")
  @ApiOperation({ summary: "Cadastra usuário (cria também o perfil doador/entidade) e retorna o JWT" })
  @ApiCreatedResponse({ description: "Usuário cadastrado; retorna access_token, perfil e nome" })
  @ApiBadRequestResponse({ description: "Dados inválidos ou dados de perfil obrigatórios ausentes" })
  @ApiConflictResponse({ description: "E-mail já cadastrado" })
  register(@Body() dto: RegisterDto) {
    return this.auth.register(dto);
  }

  @Post("login")
  @HttpCode(200)
  @ApiOperation({ summary: "Autentica por e-mail e senha e retorna o JWT" })
  @ApiOkResponse({ description: "Autenticado; retorna access_token, perfil e nome" })
  @ApiBadRequestResponse({ description: "Dados inválidos" })
  @ApiUnauthorizedResponse({ description: "Credenciais inválidas" })
  login(@Body() dto: LoginDto) {
    return this.auth.login(dto);
  }

  @Get("me")
  @ApiBearerAuth()
  @UseGuards(AuthGuard("jwt"))
  @ApiOperation({ summary: "Retorna o usuário autenticado e seu perfil" })
  @ApiOkResponse({ description: "Usuário autenticado (sem a senha)" })
  @ApiUnauthorizedResponse({ description: "Token ausente ou inválido" })
  me(@GetUser() user: { id: string }) {
    return this.auth.me(user.id);
  }
}
