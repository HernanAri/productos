import { Body, Controller, Delete, Get, Param, Put, Post } from '@nestjs/common';
import { ProductsService } from './products.service';
import { ProductsDto } from './ProductsDto';

@Controller('products')
export class ProductsController {
  constructor(private readonly productsService: ProductsService) {}

@Post()
async Create(@Body() producto: ProductsDto){
    const respuesta = await this.productsService.CreateProduct(producto);
    return {ok:true, respuesta};
}

@Get()
async Find(){
    return await this.productsService.FindAll();
}
  
@Put(':id')
async Edit(@Param('id') id:string, @Body() product: ProductsDto){
    const respuesta = await this.productsService.EditProduct(id, product);
}

@Delete(':id')
async Delete(@Param('id') id:string){
  return await this.productsService.DeleteProduct(id);
}}
