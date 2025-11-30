import { Controller, Get } from '@nestjs/common';
import { BannersService } from './banners.service';

@Controller('banners')
export class BannersController {
  constructor(private banners: BannersService) {}

  @Get()
  getPublicBanners() {
    return this.banners.findPublic();
  }
}
