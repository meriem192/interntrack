import { Module } from '@nestjs/common';
import { AuditService } from './audit.service';

// TODO US-17 – responsable : Yassine
@Module({
  providers: [AuditService],
  exports: [AuditService],
})
export class AuditModule {}
