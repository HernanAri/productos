import { MongooseModule } from '@nestjs/mongoose';
import { Mongoose, Schema } from 'mongoose';

export const ProductsSchema = new Schema({
    name: String,
    description: String,
    stock: Number,
    price: Number,
    category: String
})

export interface IProducts extends MongooseModule {
    name: string;
    description: string;
    stock: number;
    price: number;
    category: string;
}