import { IsNumber } from 'class-validator';

export class CreatePaymentIntentDto {
  @IsNumber()
  amount: number; // in rupees, you will convert to paise
}
