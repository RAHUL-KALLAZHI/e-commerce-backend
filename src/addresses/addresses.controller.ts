import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Post,
  Put,
  UseGuards,
} from '@nestjs/common';
import { AddressesService } from './addresses.service';
import { JwtAuthGuard } from '../common/decorators/jwt-auth.guard';
import { UserId } from '../common/decorators/user-id.decorator';
import { CreateAddressDto, UpdateAddressDto } from './addresses.dto';

@UseGuards(JwtAuthGuard)
@Controller('addresses')
export class AddressesController {
  constructor(private addresses: AddressesService) {}

  @Get()
  getMyAddresses(@UserId() userId: string) {
    return this.addresses.findAllForUser(userId);
  }

  @Post()
  createAddress(@UserId() userId: string, @Body() dto: CreateAddressDto) {
    return this.addresses.create(userId, dto);
  }

  @Put(':id')
  updateAddress(
    @UserId() userId: string,
    @Param('id') id: string,
    @Body() dto: UpdateAddressDto,
  ) {
    return this.addresses.update(userId, id, dto);
  }

  @Delete(':id')
  deleteAddress(@UserId() userId: string, @Param('id') id: string) {
    return this.addresses.delete(userId, id);
  }
}
