import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateBannerDto, UpdateBannerDto } from './banners.dto';

@Injectable()
export class BannersService {
  constructor(private prisma: PrismaService) {}

  findPublic() {
    return this.prisma.banner.findMany({
      where: { isActive: true },
      orderBy: { displayOrder: 'asc' },
    });
  }

  // Admin

  findAllAdmin() {
    return this.prisma.banner.findMany();
  }

  create(dto: CreateBannerDto) {
    return this.prisma.banner.create({ data: dto });
  }

  update(id: string, dto: UpdateBannerDto) {
    return this.prisma.banner.update({ where: { id }, data: dto });
  }

  delete(id: string) {
    return this.prisma.banner.delete({ where: { id } });
  }
}
