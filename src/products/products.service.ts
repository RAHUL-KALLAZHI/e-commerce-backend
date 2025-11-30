import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import {
  CreateProductDto,
  UpdateProductDto,
  CreateVariantDto,
  UpdateVariantDto,
} from './products.dto';

@Injectable()
export class ProductsService {
  constructor(private prisma: PrismaService) {}

  findAllPublic(params: { search?: string; categorySlug?: string; skip?: number; take?: number }) {
    const { search, categorySlug, skip = 0, take = 20 } = params;
    return this.prisma.product.findMany({
      where: {
        isActive: true,
        name: search ? { contains: search, mode: 'insensitive' } : undefined,
        category: categorySlug ? { slug: categorySlug } : undefined,
      },
      skip,
      take,
      include: { variants: true },
    });
  }

  findBySlug(slug: string) {
    return this.prisma.product.findUnique({
      where: { slug },
      include: { variants: true, images: true, category: true },
    });
  }

  // Admin
  findAllAdmin() {
    return this.prisma.product.findMany({ include: { variants: true } });
  }

  createProduct(dto: CreateProductDto) {
    return this.prisma.product.create({ data: dto });
  }

  updateProduct(id: string, dto: UpdateProductDto) {
    return this.prisma.product.update({ where: { id }, data: dto });
  }

  deleteProduct(id: string) {
    return this.prisma.product.delete({ where: { id } });
  }

  // Variants

  createVariant(dto: CreateVariantDto) {
    const { productId, ...rest } = dto;
    return this.prisma.productVariant.create({
      data: {
        productId,
        ...rest,
      },
    });
  }

  updateVariant(id: string, dto: UpdateVariantDto) {
    return this.prisma.productVariant.update({
      where: { id },
      data: dto,
    });
  }

  deleteVariant(id: string) {
    return this.prisma.productVariant.delete({ where: { id } });
  }
}
