import { ApiProperty, ApiPropertyOptional } from "@nestjs/swagger";
import { IsNotEmpty, IsNumber, IsOptional, Min } from "class-validator";

export class CreateDonationDto {
  @ApiProperty({ example: "Pães do dia (francês e caseiro)" })
  @IsNotEmpty() alimento!: string;

  @ApiProperty({ example: "Pães e massas" })
  @IsNotEmpty() categoria!: string;

  @ApiProperty({ example: "~8 kg / 15 porções" })
  @IsNotEmpty() quantidade!: string;

  @ApiPropertyOptional({ example: 8 })
  @IsOptional() @IsNumber() @Min(0) pesoKg?: number;

  @ApiProperty({ example: "Hoje" })
  @IsNotEmpty() validade!: string;

  @ApiProperty({ example: "Ambiente" })
  @IsNotEmpty() conservacao!: string;

  @ApiProperty({ example: "Cambuí" })
  @IsNotEmpty() bairro!: string;

  @ApiProperty({ example: "18:00" })
  @IsNotEmpty() janelaInicio!: string;

  @ApiProperty({ example: "20:00" })
  @IsNotEmpty() janelaFim!: string;
}
