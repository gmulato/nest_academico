import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { CidadeModule } from 'src/cidade/cidade.module';
import * as joi from 'joi'; 
import { ConfigModule, ConfigService } from '@nestjs/config';

const oracledb = require('oracledb');

oracledb.initOracleClient({
  libDir:'D:/cocao/oracle/client',

})

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal:true,
      validationSchema: joi.object({
        DATABASE_TYPE: joi.string().required(),
        DATABASE_HOST: joi.string().required(),
        DATABASE_PORT: joi.number().default(1521),
        DATABASE_USERNAME: joi.string().required(),
        DATABASE_DATABASE: joi.string().required(),
        DATABASE_PASSWORD: joi.string().required(),
        DATABASE_AUTOLOADENTITIES: joi.boolean().default(true),
        DATABASE_SYNCHRONIZE: joi.boolean().default(true),
        DATABASE_LOGGING: joi.boolean().default(true),
      })
    }),
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      inject:[ConfigService],
      useFactory:(configService:ConfigService)=>({
        type: 'oracle',
        host: configService.get('DATABASE_HOST'),
        port: configService.get('DATABASE_PORT'),
        username: configService.get('DATABASE_USERNAME'),
        sid: configService.get('DATABASE_DATABASE'),
        password: configService.get('DATABASE_PASSWORD'),
        autoLoadEntities:configService.get('DATABASE_AUTOLOADENTITIES'),
        synchronize:configService.get('DATABASE_SYNCHRONIZE'),
        logging: ['query', 'error'],
      })
      
    }),
    CidadeModule
  ],
})
export class AppModule {}

//host:localhost