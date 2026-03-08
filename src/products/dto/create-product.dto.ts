import { IsNotEmpty, IsNumber, IsOptional } from 'class-validator';

export class CreateProductDto {
  @IsNotEmpty()
  product_name: string;

  @IsOptional()
  subTitle?: string;

  @IsNotEmpty()
  main_category: string;

  @IsNotEmpty()
  sub_category: string;

  @IsNotEmpty()
  brand: string;

  @IsNumber()
  amount: number;

  @IsOptional()
  @IsNumber()
  discount_percentage?: number;

  @IsOptional()
  @IsNumber()
  discount_amount?: number;

  @IsOptional()
  product_description?: string;

  @IsNumber()
  stock: number;

  @IsNotEmpty()
  stock_status: string;

  @IsNotEmpty()
  seller: string;

  @IsNotEmpty()
  productStatus: string;
}
