import { ApiProperty } from "@nestjs/swagger";
import { IsEmail, IsEnum, IsNotEmpty, MinLength } from "class-validator";
import { Perfil } from "@prisma/client";

export class RegisterDto {
  @ApiProperty({ example: "Padaria Pão Nosso" })
  @IsNotEmpty()
  nome!: string;

  @ApiProperty({ example: "contato@paonosso.com" })
  @IsEmail()
  email!: string;

  @ApiProperty({ example: "senhaForte123", minLength: 6 })
  @MinLength(6)
  senha!: string;

  @ApiProperty({ enum: Perfil, example: Perfil.DOADOR })
  @IsEnum(Perfil)
  perfil!: Perfil;
}

export class LoginDto {
  @ApiProperty({ example: "contato@paonosso.com" })
  @IsEmail()
  email!: string;

  @ApiProperty({ example: "senhaForte123" })
  @IsNotEmpty()
  senha!: string;
}
