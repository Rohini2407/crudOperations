import { TypeOrmModuleOptions } from '@nestjs/typeorm';

export const typeOrmConfig: TypeOrmModuleOptions = {
  type: 'mysql',
  host: 'localhost', // NOT 127.0.0.1 for Windows MySQL
  port: 3306,
  username: 'root',
  password: 'root',
  database: 'automart',
  entities: [__dirname + '/../**/*.entity{.ts,.js}'],
  synchronize: true,
};
