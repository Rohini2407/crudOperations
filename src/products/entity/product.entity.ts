import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity('product_info')
export class Product {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ unique: true })
  product_id: string;

  @Column()
  product_name: string;

  @Column()
  subTitle: string;

  @Column()
  main_category: string;

  @Column()
  sub_category: string;

  @Column()
  brand: string;

  @Column('decimal')
  amount: number;

  @Column('decimal', { default: 0 })
  discount_percentage: number;

  @Column('decimal', { default: 0 })
  discount_amount: number;

  @Column('text')
  product_description: string;

  @Column()
  stock: number;

  @Column()
  stock_status: string;

  @Column()
  seller: string;

  @Column()
  productStatus: string;

  // 👇 ADD MISSING FIELDS YOU USED IN SERVICE

  @Column({ default: 'NA' })
  color: string;

  @Column({ default: 'no' })
  preturn: string;

  @Column({ default: 'NA' })
  warranty: string;

  @Column('decimal', { default: 0 })
  actualweight: number;

  @Column('decimal', { default: 0 })
  finalWeight: number;

  @Column('decimal', { default: 0 })
  length: number;

  @Column('decimal', { default: 0 })
  width: number;

  @Column('decimal', { default: 0 })
  height: number;

  @Column('decimal', { default: 0 })
  volumetricWeight: number;

  @Column({ default: 'NA' })
  fuelType: string;

  @Column({ default: 'NA' })
  transmissionType: string;

  @Column({ default: 'NA' })
  hsnCode: string;

  @Column('decimal', { default: 0 })
  gstPercentage: number;

  @Column('decimal', { default: 0 })
  expectedPrice: number;

  @Column('decimal', { default: 0 })
  gstPrice: number;

  @Column('decimal', { default: 0 })
  indirectFee: number;

  @Column('decimal', { default: 0 })
  platformFee: number;

  @Column('decimal', { default: 0 })
  shippingCharges: number;

  @Column({ default: 'NA' })
  partnumber: string;

  @Column({ default: 'NA' })
  vehicleName: string;

  @Column({ default: 'NA' })
  vehicleVariant: string;

  @Column({ default: 'NA' })
  vehicleBrand: string;

  @Column({ default: 'NA' })
  materialtype: string;

  @Column({ default: 'NA' })
  remark: string;

  @Column({ type: 'datetime', default: () => 'CURRENT_TIMESTAMP' })
  create_date: Date;

  @Column({
    type: 'datetime',
    default: () => 'CURRENT_TIMESTAMP',
    onUpdate: 'CURRENT_TIMESTAMP',
  })
  updated_date: Date;
}
