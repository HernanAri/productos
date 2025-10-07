import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { IProducts } from './productsModel';
import { ProductsDto } from './ProductsDto';

@Injectable()
export class ProductsService {
  constructor(
    @InjectModel('Product') private readonly productoModel: Model<IProducts>,
  ) {}

  async CreateProduct(producto: ProductsDto) {
    return await this.productoModel.create(producto);
  }

  async FindAll() {
    return await this.productoModel.find();
  }

  async EditProduct(id: string, producto: ProductsDto) {
    return await this.productoModel.findByIdAndUpdate(id, producto, { new: true });
  }

  async DeleteProduct(id: string) {
    return await this.productoModel.findByIdAndDelete(id);
  }
}
