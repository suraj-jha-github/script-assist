import { registerAs } from '@nestjs/config';

export default registerAs('bull', () => ({
  connection: {
    host: process.env.REDIS_HOST || 'redis-10964.c16.us-east-1-2.ec2.redns.redis-cloud.com',
    port: parseInt(process.env.REDIS_PORT || '10964', 10),
    password: process.env.REDIS_PASSWORD || 'L3OX7egRybAdT82VRDkF9Jrd6MdahMDf',
  },
})); 