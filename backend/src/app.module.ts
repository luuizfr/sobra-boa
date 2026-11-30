import { Module } from "@nestjs/common";
import { ScheduleModule } from "@nestjs/schedule";
import { PrismaModule } from "./prisma/prisma.module";
import { MailModule } from "./mail/mail.module";
import { AuthModule } from "./auth/auth.module";
import { DonationsModule } from "./donations/donations.module";
import { ReservationsModule } from "./reservations/reservations.module";
import { EntitiesModule } from "./entities/entities.module";
import { StatsModule } from "./stats/stats.module";

@Module({
  imports: [
    ScheduleModule.forRoot(),
    PrismaModule,
    MailModule,
    AuthModule,
    DonationsModule,
    ReservationsModule,
    EntitiesModule,
    StatsModule,
  ],
})
export class AppModule {}
