import { Injectable, Logger } from "@nestjs/common";
import * as nodemailer from "nodemailer";

export interface EmailEnviado {
  para: string;
  assunto: string;
  corpo: string;
  em: string;
  modo: "smtp" | "simulado";
}

/**
 * Envio de e-mail. Se houver SMTP configurado (MAIL_HOST no .env), envia de verdade;
 * caso contrário opera em MODO SIMULADO (registra e loga), o suficiente para a
 * demonstração acadêmica sem depender de um servidor de e-mail externo.
 */
@Injectable()
export class MailService {
  private readonly logger = new Logger("MailService");
  private transporter: nodemailer.Transporter | null = null;
  private readonly enviados: EmailEnviado[] = [];

  constructor() {
    if (process.env.MAIL_HOST) {
      this.transporter = nodemailer.createTransport({
        host: process.env.MAIL_HOST,
        port: Number(process.env.MAIL_PORT ?? 587),
        secure: process.env.MAIL_SECURE === "true",
        auth: process.env.MAIL_USER
          ? { user: process.env.MAIL_USER, pass: process.env.MAIL_PASS }
          : undefined,
      });
    }
  }

  async enviar(para: string, assunto: string, corpo: string): Promise<EmailEnviado> {
    const registro: EmailEnviado = {
      para,
      assunto,
      corpo,
      em: new Date().toISOString(),
      modo: this.transporter ? "smtp" : "simulado",
    };

    if (this.transporter) {
      try {
        await this.transporter.sendMail({
          from: process.env.MAIL_FROM ?? "Sobra Boa <nao-responder@sobraboa.org>",
          to: para,
          subject: assunto,
          text: corpo,
        });
      } catch (e) {
        this.logger.error("Falha ao enviar e-mail: " + (e as Error).message);
      }
    } else {
      this.logger.log(`📧 [SIMULADO] Para: ${para} | Assunto: ${assunto}`);
      this.logger.log(`   ${corpo.replace(/\n+/g, " ")}`);
    }

    this.enviados.unshift(registro);
    if (this.enviados.length > 50) this.enviados.pop();
    return registro;
  }

  /** Notificação de reserva ao doador (RF07). */
  async notificarReserva(doadorEmail: string, doadorNome: string, alimento: string, entidade: string) {
    const assunto = `Sua doação "${alimento}" foi reservada`;
    const corpo =
      `Olá, ${doadorNome}.\n\n` +
      `A entidade "${entidade}" reservou a sua doação "${alimento}".\n` +
      `Combine a retirada dentro da janela informada e confirme a entrega no Sobra Boa.\n\n` +
      `— Equipe Sobra Boa`;
    return this.enviar(doadorEmail, assunto, corpo);
  }

  getEnviados() {
    return this.enviados;
  }
}
