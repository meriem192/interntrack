import { Module } from '@nestjs/common';
import { MatchingService } from './matching.service';

// TODO US-11 – responsable : Meriem
@Module({
  providers: [MatchingService],
  exports: [MatchingService],
})
export class MatchingModule {}
