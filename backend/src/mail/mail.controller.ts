import { Controller, Get } from "@nestjs/common";
import { ApiOkResponse, ApiOperation, ApiTags } from "@nestjs/swagger";
import { MailService } from "./mail.service";

@ApiTags("mail")
@Controller("mail")
export class MailController {
  constructor(private mail: MailService) {}

  @Get()
  @ApiOperation({ summary: "Lista os e-mails de notificação enviados (auxílio de demonstração)" })
  @ApiOkResponse({ description: "Lista dos últimos e-mails (modo SMTP ou simulado)" })
  listar() {
    return this.mail.getEnviados();
  }
}
