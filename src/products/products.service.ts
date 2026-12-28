import { Injectable } from '@nestjs/common';
import type { Product } from './product.interface';

@Injectable()
export class ProductsService {
  private readonly products: Product[] = [
    {
      id: 1,
      sku: 'SHOE-RUN-001',
      name: 'AeroStride Running Shoes',
      description:
        'Lightweight running shoes with breathable mesh and cushioned soles.',
    },
    {
      id: 2,
      sku: 'TSHIRT-TRN-001',
      name: 'ActiveFit Training T-Shirt',
      description:
        'Moisture-wicking training shirt designed for high-intensity workouts.',
    },
    {
      id: 3,
      sku: 'BAG-SPT-001',
      name: 'ProCarry Sports Backpack',
      description:
        'Water-resistant 25-liter backpack with a dedicated shoe compartment.',
    },
  ];

  findAll(): Product[] {
    return this.products.map((product) => ({
      ...product,
    }));
  }

  findById(id: number): Product | undefined {
    const product = this.products.find((product) => product.id === id);

    if (product) {
      return { ...product };
    }

    return undefined;
  }
}
