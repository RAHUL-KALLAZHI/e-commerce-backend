import { Injectable, BadRequestException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateOrderDto } from './orders.dto';
import { OrderStatus, PaymentStatus } from '@prisma/client'; // ⬅️ IMPORTANT ENUMS

@Injectable()
export class OrdersService {
  constructor(private prisma: PrismaService) {}

  async createFromCart(userId: string, dto: CreateOrderDto) {
    const cart = await this.prisma.cart.findUnique({
      where: { userId },
      include: {
        items: { include: { product: true, variant: true } },
      },
    });

    if (!cart || cart.items.length === 0) {
      throw new BadRequestException('Cart is empty');
    }

    // Calculate totals
    let subtotal = 0;
    for (const item of cart.items) {
      const price = item.variant?.salePrice ?? item.variant?.price ?? 0;
      subtotal += price * item.quantity;
    }

    const deliveryFee = 0;
    const taxAmount = 0;
    const discountAmount = 0;
    const totalAmount = subtotal + deliveryFee + taxAmount - discountAmount;

    return this.prisma.$transaction(async (tx) => {
      const order = await tx.order.create({
        data: {
          userId,
          addressId: dto.addressId,

          // ✔ Use Prisma Enum
          status: OrderStatus.CONFIRMED,

          subtotalAmount: subtotal,
          deliveryFee,
          taxAmount,
          discountAmount,
          totalAmount,

          // ✔ Use Prisma Enum again
          paymentStatus: PaymentStatus.PAID,
          paymentId: dto.paymentId,

          // OK (string field in Prisma)
          paymentMethod: 'ONLINE',

          items: {
            create: cart.items.map((item) => ({
              productId: item.productId,
              variantId: item.variantId,
              productName: item.product.name,
              variantName: item.variant?.name ?? null,
              unitPrice: item.variant?.salePrice ?? item.variant?.price ?? 0,
              quantity: item.quantity,
              totalPrice:
                (item.variant?.salePrice ?? item.variant?.price ?? 0) *
                item.quantity,
            })),
          },
        },
      });

      await tx.cartItem.deleteMany({
        where: { cartId: cart.id },
      });

      return order;
    });
  }

  findForUser(userId: string) {
    return this.prisma.order.findMany({
      where: { userId },
      orderBy: { createdAt: 'desc' },
      include: { items: true },
    });
  }

  findOneForUser(userId: string, id: string) {
    return this.prisma.order.findFirst({
      where: { id, userId },
      include: { items: true, address: true },
    });
  }

  // Admin
  findAllAdmin() {
    return this.prisma.order.findMany({
      orderBy: { createdAt: 'desc' },
      include: { items: true, user: true },
    });
  }

  updateStatus(id: string, status: OrderStatus) {
    return this.prisma.order.update({
      where: { id },
      data: { status },
    });
  }
}
