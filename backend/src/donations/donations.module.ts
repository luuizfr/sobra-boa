import { Module } from "@nestjs/common";
import { DonationsService } from "./donations.service";
import { DonationsController } from "./donations.controller";
import { TasksService } from "../tasks/tasks.service";

@Module({
  controllers: [DonationsController],
  providers: [DonationsService, TasksService],
  exports: [DonationsService],
})
export class DonationsModule {}
