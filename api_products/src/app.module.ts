import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ProductsModule } from './products/products.module';
import { Mongoose } from 'mongoose';
import { MongooseModule } from '@nestjs/mongoose';
import 'dotenv/config';

const BD = process.env.MONGO_DB;

@Module({
  imports: [
    ProductsModule,
    MongooseModule.forRoot(BD ||'')
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
