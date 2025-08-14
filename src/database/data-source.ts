import { DataSource, DataSourceOptions } from 'typeorm';
import * as dotenv from 'dotenv';
import { CreateInitialSchema1710752400000 } from './migrations/1710752400000-CreateInitialSchema';

// Load environment variables
dotenv.config();

export const dataSourceOptions: DataSourceOptions = {
  type: 'postgres',
  host: process.env.DB_HOST || 'ep-billowing-bread-aehrxpes-pooler.c-2.us-east-2.aws.neon.tech',
  port: parseInt(process.env.DB_PORT || '5432', 10),
  username: process.env.DB_USERNAME || 'neondb_owner',
  password: process.env.DB_PASSWORD || 'npg_gVZSjEx2cO8y',
  database: process.env.DB_DATABASE || 'neondb',
  ssl: process.env.DB_SSL === 'true' ? { rejectUnauthorized: false } : true,
  entities: [__dirname + '/../**/*.entity{.ts,.js}'],
  migrations: [CreateInitialSchema1710752400000],
  migrationsTableName: 'migrations',
  synchronize: false, // Important: Set to false for production
  logging: process.env.NODE_ENV === 'development',
};

const dataSource = new DataSource(dataSourceOptions);
export default dataSource;
