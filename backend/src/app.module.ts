import { Module } from "@nestjs/common";
import { PrismaModule } from "./prisma/prisma.module";
import { AuthModule } from "./auth/auth.module";
import { DonationsModule } from "./donations/donations.module";

@Module({
  imports: [PrismaModule, AuthModule, DonationsModule],
})
export class AppModule {}
