import { BadRequestException, ConflictException, Injectable, UnauthorizedException } from "@nestjs/common";
import { JwtService } from "@nestjs/jwt";
import { Perfil } from "@prisma/client";
import * as bcrypt from "bcryptjs";
import { PrismaService } from "../prisma/prisma.service";
import { LoginDto, RegisterDto } from "./dto";

@Injectable()
export class AuthService {
  constructor(private prisma: PrismaService, private jwt: JwtService) {}

  async register(dto: RegisterDto) {
    const existe = await this.prisma.user.findUnique({ where: { email: dto.email } });
    if (existe) throw new ConflictException("E-mail já cadastrado");

    const senhaHash = await bcrypt.hash(dto.senha, 10);

    // DOADOR e ENTIDADE precisam dos dados de perfil
    if (dto.perfil !== Perfil.ADMIN) {
      const faltando = ["razaoSocial", "cnpj", "responsavel", "endereco", "bairro"].filter(
        (c) => !(dto as any)[c],
      );
      if (faltando.length) {
        throw new BadRequestException("Dados do perfil obrigatórios: " + faltando.join(", "));
      }
    }

    const dadosPerfil = {
      razaoSocial: dto.razaoSocial!,
      cnpj: dto.cnpj!,
      responsavel: dto.responsavel!,
      telefone: dto.telefone,
      endereco: dto.endereco!,
      bairro: dto.bairro!,
    };

    const user = await this.prisma.user.create({
      data: {
        nome: dto.nome,
        email: dto.email,
        senhaHash,
        perfil: dto.perfil,
        establishment: dto.perfil === Perfil.DOADOR ? { create: dadosPerfil } : undefined,
        entity: dto.perfil === Perfil.ENTIDADE ? { create: dadosPerfil } : undefined,
      },
    });

    return this.assinarToken(user.id, user.email, user.perfil, user.nome);
  }

  async login(dto: LoginDto) {
    const user = await this.prisma.user.findUnique({ where: { email: dto.email } });
    if (!user) throw new UnauthorizedException("Credenciais inválidas");
    const ok = await bcrypt.compare(dto.senha, user.senhaHash);
    if (!ok) throw new UnauthorizedException("Credenciais inválidas");
    return this.assinarToken(user.id, user.email, user.perfil, user.nome);
  }

  async me(userId: string) {
    const user = await this.prisma.user.findUnique({
      where: { id: userId },
      include: { establishment: true, entity: true },
    });
    if (!user) throw new UnauthorizedException();
    const { senhaHash, ...semSenha } = user;
    return semSenha;
  }

  private assinarToken(sub: string, email: string, perfil: string, nome: string) {
    const access_token = this.jwt.sign({ sub, email, perfil });
    return { access_token, perfil, nome };
  }
}
