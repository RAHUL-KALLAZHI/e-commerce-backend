import {
  Body,
  Controller,
  Get,
  Param,
  Post,
  Put,
  Delete,
  UseGuards,
} from '@nestjs/common';
import { Roles } from '../common/decorators/roles.decorator';
import { JwtAuthGuard } from '../common/decorators/jwt-auth.guard';
import { RolesGuard } from '../common/decorators/roles.guard';

import { CategoriesService } from '../categories/categories.service';
import { ProductsService } from '../products/products.service';
import { OrdersService } from '../orders/orders.service';
import { BannersService } from '../banners/banners.service';

import {
  CreateCategoryDto,
  UpdateCategoryDto,
} from '../categories/categories.dto';
import {
  CreateProductDto,
  UpdateProductDto,
  CreateVariantDto,
  UpdateVariantDto,
} from '../products/products.dto';
import { CreateBannerDto, UpdateBannerDto } from '../banners/banners.dto';
import { UpdateOrderStatusDto } from 'src/orders/dto/update-order-status.dto';

@UseGuards(JwtAuthGuard, RolesGuard)
@Roles('ADMIN')
@Controller('admin')
export class AdminController {
  constructor(
    private categories: CategoriesService,
    private products: ProductsService,
    private orders: OrdersService,
    private banners: BannersService,
  ) {}

  // Categories
  @Get('categories')
  getCategories() {
    return this.categories.findAllAdmin();
  }

  @Post('categories')
  createCategory(@Body() dto: CreateCategoryDto) {
    return this.categories.create(dto);
  }

  @Put('categories/:id')
  updateCategory(@Param('id') id: string, @Body() dto: UpdateCategoryDto) {
    return this.categories.update(id, dto);
  }

  @Delete('categories/:id')
  deleteCategory(@Param('id') id: string) {
    return this.categories.delete(id);
  }

  // Products

  @Get('products')
  getProducts() {
    return this.products.findAllAdmin();
  }

  @Post('products')
  createProduct(@Body() dto: CreateProductDto) {
    return this.products.createProduct(dto);
  }

  @Put('products/:id')
  updateProduct(@Param('id') id: string, @Body() dto: UpdateProductDto) {
    return this.products.updateProduct(id, dto);
  }

  @Delete('products/:id')
  deleteProduct(@Param('id') id: string) {
    return this.products.deleteProduct(id);
  }

  // Variants
  @Post('products/:id/variants')
  createVariant(
    @Param('id') productId: string,
    @Body() body: CreateVariantDto,
  ) {
    return this.products.createVariant({ ...body, productId });
  }

  @Put('variants/:id')
  updateVariant(@Param('id') id: string, @Body() dto: UpdateVariantDto) {
    return this.products.updateVariant(id, dto);
  }

  @Delete('variants/:id')
  deleteVariant(@Param('id') id: string) {
    return this.products.deleteVariant(id);
  }

  // Orders

  @Get('orders')
  getOrders() {
    return this.orders.findAllAdmin();
  }

  @Put('orders/:id/status')
  updateOrderStatus(
    @Param('id') id: string,
    @Body() dto: UpdateOrderStatusDto,
  ) {
    return this.orders.updateStatus(id, dto.status);
  }

  // Banners

  @Get('banners')
  getBanners() {
    return this.banners.findAllAdmin();
  }

  @Post('banners')
  createBanner(@Body() dto: CreateBannerDto) {
    return this.banners.create(dto);
  }

  @Put('banners/:id')
  updateBanner(@Param('id') id: string, @Body() dto: UpdateBannerDto) {
    return this.banners.update(id, dto);
  }

  @Delete('banners/:id')
  deleteBanner(@Param('id') id: string) {
    return this.banners.delete(id);
  }
}
