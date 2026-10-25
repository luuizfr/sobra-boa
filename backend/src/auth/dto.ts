import { ApiProperty, ApiPropertyOptional } from "@nestjs/swagger";
import { IsEmail, IsEnum, IsNotEmpty, IsOptional, MinLength } from "class-validator";
import { Perfil } from "@prisma/client";

export class RegisterDto {
  @ApiProperty({ example: "Padaria Pão Nosso" })
  @IsNotEmpty() nome!: string;

  @ApiProperty({ example: "contato@paonosso.com" })
  @IsEmail() email!: string;

  @ApiProperty({ example: "senhaForte123", minLength: 6 })
  @MinLength(6) senha!: string;

  @ApiProperty({ enum: Perfil, example: Perfil.DOADOR })
  @IsEnum(Perfil) perfil!: Perfil;

  // Dados do perfil (obrigatórios para DOADOR e ENTIDADE)
  @ApiPropertyOptional({ example: "Padaria Pão Nosso LTDA" })
  @IsOptional() razaoSocial?: string;

  @ApiPropertyOptional({ example: "11.111.111/0001-11" })
  @IsOptional() cnpj?: string;

  @ApiPropertyOptional({ example: "João Batista" })
  @IsOptional() responsavel?: string;

  @ApiPropertyOptional({ example: "(19) 90000-0001" })
  @IsOptional() telefone?: string;

  @ApiPropertyOptional({ example: "Rua das Flores, 120" })
  @IsOptional() endereco?: string;

  @ApiPropertyOptional({ example: "Cambuí" })
  @IsOptional() bairro?: string;
}

export class LoginDto {
  @ApiProperty({ example: "contato@paonosso.com" })
  @IsEmail() email!: string;

  @ApiProperty({ example: "senhaForte123" })
  @IsNotEmpty() senha!: string;
}
