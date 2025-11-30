import { Module } from '@nestjs/common';
import { AdminController } from './admin.controller';
import { AdminService } from './admin.service';
import { CategoriesModule } from '../categories/categories.module';
import { ProductsModule } from '../products/products.module';
import { OrdersModule } from '../orders/orders.module';
import { BannersModule } from '../banners/banners.module';

@Module({
  imports: [CategoriesModule, ProductsModule, OrdersModule, BannersModule],
  controllers: [AdminController],
  providers: [AdminService],
})
export class AdminModule {}
