import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
  UseGuards,
} from '@nestjs/common';
import { CartService } from './cart.service';
import { JwtAuthGuard } from '../common/decorators/jwt-auth.guard';
import { UserId } from '../common/decorators/user-id.decorator';
import { AddCartItemDto, UpdateCartItemDto } from './cart.dto';

@UseGuards(JwtAuthGuard)
@Controller('cart')
export class CartController {
  constructor(private cart: CartService) {}

  @Get()
  getCart(@UserId() userId: string) {
    return this.cart.getCart(userId);
  }

  @Post('items')
  addItem(@UserId() userId: string, @Body() dto: AddCartItemDto) {
    return this.cart.addItem(userId, dto);
  }

  @Patch('items/:id')
  updateItem(
    @UserId() userId: string,
    @Param('id') id: string,
    @Body() dto: UpdateCartItemDto,
  ) {
    return this.cart.updateItem(userId, id, dto);
  }

  @Delete('items/:id')
  removeItem(@UserId() userId: string, @Param('id') id: string) {
    return this.cart.removeItem(userId, id);
  }

  @Delete()
  clear(@UserId() userId: string) {
    return this.cart.clearCart(userId);
  }
}
