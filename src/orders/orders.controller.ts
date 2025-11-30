import { Body, Controller, Get, Param, Post, UseGuards } from '@nestjs/common';
import { OrdersService } from './orders.service';
import { JwtAuthGuard } from '../common/decorators/jwt-auth.guard';
import { UserId } from '../common/decorators/user-id.decorator';
import { CreateOrderDto } from './orders.dto';

@UseGuards(JwtAuthGuard)
@Controller('orders')
export class OrdersController {
  constructor(private orders: OrdersService) {}

  @Post()
  createOrder(@UserId() userId: string, @Body() dto: CreateOrderDto) {
    return this.orders.createFromCart(userId, dto);
  }

  @Get()
  getMyOrders(@UserId() userId: string) {
    return this.orders.findForUser(userId);
  }

  @Get(':id')
  getMyOrder(@UserId() userId: string, @Param('id') id: string) {
    return this.orders.findOneForUser(userId, id);
  }
}
