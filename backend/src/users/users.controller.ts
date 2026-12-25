import { Controller, Get } from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import { UsersService } from './users.service';
import { CurrentUser } from 'src/common/decorators/current-user.decorator';
import type { AuthUser } from '../common/decorators/current-user.decorator';

// TODO US-01 – responsable : Meriem
@ApiTags('users')
@ApiBearerAuth()
@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Get('me')
  @ApiOperation({ summary: 'Consulter son compte et son profil' })
  me(@CurrentUser() user: AuthUser) {
    return this.usersService.findMe(user.id);
  }
}
