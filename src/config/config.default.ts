import { MidwayConfig } from '@midwayjs/core';

export default {
  // use for cookie sign key, should change to your own and keep security
  keys: '1754117067436_3357',
  koa: {
    port: 7001,
  },
  swagger: {
    swaggerPath: '/swagger-ui',
    tagSortable: true,
    title: 'AI Code Service API',
    description: 'API documentation for AI Code Service',
    version: '1.0.0',
  },
  typeorm:{
    dataSource:{
      default:{
      type: 'mysql',
      host: 'localhost',
      port: 3306,
      username: 'root',
      password: '170426',
      database: 'project',
      synchronize: false,
      logging: false,

      entities: [
          'entity',                 // 特定目录
          '**/*.entity.{j,t}s',     // 通配加后缀匹配
        ]
    }
    }
  }
} as MidwayConfig;
