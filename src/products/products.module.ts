import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Product } from './entity/product.entity';
import { ProductsService } from './products.service';
import { ProductsController } from './products.controller';
import { RedisModule } from '../redis/redis.module';

@Module({
  imports: [TypeOrmModule.forFeature([Product]), RedisModule],
  providers: [ProductsService],
  controllers: [ProductsController],
})
export class ProductsModule {}
