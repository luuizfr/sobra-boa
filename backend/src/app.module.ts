import { Module } from "@nestjs/common";
import { PrismaModule } from "./prisma/prisma.module";
import { AuthModule } from "./auth/auth.module";
import { DonationsModule } from "./donations/donations.module";
import { ReservationsModule } from "./reservations/reservations.module";
import { EntitiesModule } from "./entities/entities.module";
import { StatsModule } from "./stats/stats.module";

@Module({
  imports: [PrismaModule, AuthModule, DonationsModule, ReservationsModule, EntitiesModule, StatsModule],
})
export class AppModule {}
