import { Controller } from '@nestjs/common';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { CvsService } from './cvs.service';

// TODO US-06 – responsable : Meriem
@ApiTags('cvs')
@ApiBearerAuth()
@Controller('cvs')
export class CvsController {
  constructor(private readonly cvsService: CvsService) {}
}
