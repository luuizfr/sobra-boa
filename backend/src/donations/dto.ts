import { ApiProperty } from "@nestjs/swagger";
import { IsNotEmpty } from "class-validator";

export class CreateDonationDto {
  @ApiProperty({ example: "Pães do dia (francês e caseiro)" })
  @IsNotEmpty() alimento!: string;

  @ApiProperty({ example: "Pães e massas" })
  @IsNotEmpty() categoria!: string;

  @ApiProperty({ example: "~8 kg" })
  @IsNotEmpty() quantidade!: string;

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

  @ApiProperty({ example: "estab-uuid-do-doador" })
  @IsNotEmpty() establishmentId!: string;
}
