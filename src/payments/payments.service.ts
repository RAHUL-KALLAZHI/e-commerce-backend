import { BadRequestException, Injectable } from '@nestjs/common';
import { razorpayClient } from './razorpay.provider';
import { CreatePaymentIntentDto } from './payments.dto';

@Injectable()
export class PaymentsService {
  async createOrder(dto: CreatePaymentIntentDto) {
    const options = {
      amount: Math.round(dto.amount * 100), // rupees → paise
      currency: 'INR',
      payment_capture: 1,
    };

    if (!razorpayClient) {
      throw new BadRequestException('Payments are disabled');
    }

    const order = await razorpayClient.orders.create(options);
    return order;
  }

  verifySignature(payload: any, signature: string) {
    // TODO: Implement HMAC verification using RAZORPAY_KEY_SECRET
    console.log(payload, signature);
    return true;
  }
}
