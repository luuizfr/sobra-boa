import { Injectable, Logger } from "@nestjs/common";
import { Cron, CronExpression } from "@nestjs/schedule";
import { DonationsService } from "../donations/donations.service";

/** Tarefa agendada: expira automaticamente os lotes vencidos (não retirados na janela). */
@Injectable()
export class TasksService {
  private readonly logger = new Logger("TasksService");
  constructor(private donations: DonationsService) {}

  @Cron(CronExpression.EVERY_MINUTE)
  async expirarLotesVencidos() {
    const n = await this.donations.expirarVencidos();
    if (n > 0) this.logger.log(`Lotes expirados automaticamente: ${n}`);
  }
}
