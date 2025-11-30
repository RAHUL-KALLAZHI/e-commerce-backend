import { Controller, Get, Param, Query } from '@nestjs/common';
import { ProductsService } from './products.service';

@Controller('products')
export class ProductsController {
  constructor(private products: ProductsService) {}

  @Get()
  list(
    @Query('search') search?: string,
    @Query('category') categorySlug?: string,
    @Query('page') page = 1,
    @Query('limit') limit = 20,
  ) {
    const skip = (Number(page) - 1) * Number(limit);
    const take = Number(limit);

    return this.products.findAllPublic({ search, categorySlug, skip, take });
  }

  @Get(':slug')
  get(@Param('slug') slug: string) {
    return this.products.findBySlug(slug);
  }
}
