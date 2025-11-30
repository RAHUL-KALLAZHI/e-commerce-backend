import { Controller, Get, Put, Body, UseGuards } from '@nestjs/common';
import { UsersService } from './users.service';
import { JwtAuthGuard } from '../common/decorators/jwt-auth.guard';
import { UserId } from '../common/decorators/user-id.decorator';

@UseGuards(JwtAuthGuard)
@Controller('users')
export class UsersController {
  constructor(private users: UsersService) {}

  @Get('me')
  me(@UserId() userId: string) {
    return this.users.findById(userId);
  }

  @Put('me')
  updateMe(@UserId() userId: string, @Body() dto: any) {
    return this.users.update(userId, dto);
  }
}
