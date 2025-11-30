import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateAddressDto, UpdateAddressDto } from './addresses.dto';

@Injectable()
export class AddressesService {
  constructor(private prisma: PrismaService) {}

  findAllForUser(userId: string) {
    return this.prisma.address.findMany({ where: { userId } });
  }

  create(userId: string, dto: CreateAddressDto) {
    return this.prisma.address.create({
      data: {
        userId,
        ...dto,
      },
    });
  }

  update(userId: string, addressId: string, dto: UpdateAddressDto) {
    return this.prisma.address.update({
      where: { id: addressId, userId },
      data: dto,
    });
  }

  delete(userId: string, addressId: string) {
    return this.prisma.address.delete({
      where: { id: addressId, userId },
    });
  }
}
