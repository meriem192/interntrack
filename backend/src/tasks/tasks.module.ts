import { Module } from '@nestjs/common';
import { TasksService } from './tasks.service';

// TODO US-13 / US-15 – responsable : Yassine (rappels) et Meriem (expiration)
@Module({
  providers: [TasksService],
  exports: [TasksService],
})
export class TasksModule {}
