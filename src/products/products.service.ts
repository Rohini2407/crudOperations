import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import Redis from 'ioredis';

import { Product } from './entity/product.entity';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';

@Injectable()
export class ProductsService {
  constructor(
    @InjectRepository(Product)
    private repo: Repository<Product>,

    @Inject('REDIS_CLIENT')
    private redis: Redis,
  ) {}

  // CREATE
  async create(dto: CreateProductDto) {
    const productId = `PRD-${Date.now()}`;

    const product = this.repo.create({
      product_id: productId,

      product_name: dto.product_name,
      subTitle: dto.subTitle ?? '',

      main_category: dto.main_category,
      sub_category: dto.sub_category,

      brand: dto.brand,
      amount: dto.amount,

      discount_percentage: dto.discount_percentage ?? 0,
      discount_amount: dto.discount_amount ?? 0,

      product_description: dto.product_description ?? '',

      stock: dto.stock,
      stock_status: dto.stock_status,

      seller: dto.seller,
      productStatus: dto.productStatus,

      // REQUIRED DB FIELDS (SAFE DEFAULTS)
      color: 'NA',
      preturn: 'no',
      warranty: 'NA',

      actualweight: 0,
      finalWeight: 0,
      length: 0,
      width: 0,
      height: 0,
      volumetricWeight: 0,

      fuelType: 'NA',
      transmissionType: 'NA',

      hsnCode: 'NA',
      gstPercentage: 0,

      expectedPrice: dto.amount,
      gstPrice: 0,

      indirectFee: 0,
      platformFee: 0,
      shippingCharges: 0,

      partnumber: 'NA',

      vehicleName: 'NA',
      vehicleVariant: 'NA',
      vehicleBrand: 'NA',

      materialtype: 'NA',
      remark: 'NA',

      create_date: new Date(),
      updated_date: new Date(),
    });

    const saved = await this.repo.save(product);

    await this.redis.del('products_all');

    return saved;
  }

  // READ ALL (WITH CACHE)
  async findAll() {
    const cached = await this.redis.get('products_all');

    if (cached) {
      try {
        // eslint-disable-next-line @typescript-eslint/no-unsafe-return
        return JSON.parse(cached);
        // eslint-disable-next-line @typescript-eslint/no-unused-vars
      } catch (err) {
        await this.redis.del('products_all');
      }
    }

    const products = await this.repo.find();

    await this.redis.set('products_all', JSON.stringify(products), 'EX', 60);

    return products;
  }

  // READ SINGLE
  async findOne(id: number) {
    const cacheKey = `product_${id}`;

    const cached = await this.redis.get(cacheKey);

    if (cached) {
      // eslint-disable-next-line @typescript-eslint/no-unsafe-return
      return JSON.parse(cached);
    }

    const product = await this.repo.findOne({ where: { id } });

    if (!product) {
      throw new NotFoundException('Product not found');
    }

    await this.redis.set(cacheKey, JSON.stringify(product), 'EX', 60);

    return product;
  }

  // UPDATE
  async update(id: number, dto: UpdateProductDto) {
    await this.repo.update(id, dto);

    await this.redis.del(`product_${id}`);
    await this.redis.del('products_all');

    // eslint-disable-next-line @typescript-eslint/no-unsafe-return
    return this.findOne(id);
  }

  // DELETE
  async remove(id: number) {
    // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment
    const product = await this.findOne(id);

    await this.repo.remove(product);

    await this.redis.del(`product_${id}`);
    await this.redis.del('products_all');

    return { message: 'Product deleted successfully' };
  }
}
