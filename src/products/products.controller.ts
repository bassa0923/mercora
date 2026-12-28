import {
  Controller,
  Get,
  Param,
  ParseIntPipe,
  NotFoundException,
  BadRequestException,
} from '@nestjs/common';
import { ProductsService } from './products.service';
import type { Product } from './product.interface';

@Controller('products')
export class ProductsController {
  constructor(private readonly productsService: ProductsService) {}

  @Get()
  findAll(): Product[] {
    return this.productsService.findAll();
  }

  @Get(':id')
  findById(@Param('id', ParseIntPipe) id: number): Product {
    if (!Number.isSafeInteger(id) || id <= 0) {
      throw new BadRequestException(
        'Product ID must be a positive safe integer',
      );
    }

    const product = this.productsService.findById(id);

    if (!product) {
      throw new NotFoundException(`Product with id: ${id} not found`);
    }

    return product;
  }
}
