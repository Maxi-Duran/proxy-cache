import { Module } from '@nestjs/common';
import { ProxyCommand } from './proxy.command';
import { CacheService } from './cache/cache.service';
import { ProductsController } from './products/products.controller';
import { HttpModule } from '@nestjs/axios';
@Module({
  controllers: [ProductsController],
  imports: [HttpModule],
  providers: [ProxyCommand, CacheService],
})
export class AppModule {}
