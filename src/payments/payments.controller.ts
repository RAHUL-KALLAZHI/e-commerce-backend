import { Body, Controller, Post, UseGuards } from '@nestjs/common';
import { PaymentsService } from './payments.service';
import { JwtAuthGuard } from '../common/decorators/jwt-auth.guard';
import { CreatePaymentIntentDto } from './payments.dto';

@UseGuards(JwtAuthGuard)
@Controller('payments')
export class PaymentsController {
  constructor(private payments: PaymentsService) {}

  @Post('create-order')
  createPaymentOrder(@Body() dto: CreatePaymentIntentDto) {
    return this.payments.createOrder(dto);
  }

  // Webhook endpoint etc can go here
}
