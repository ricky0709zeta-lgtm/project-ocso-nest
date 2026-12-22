import { Injectable, NotFoundException } from '@nestjs/common';
import { v4 as uuid} from 'uuid'
import { CreateProductDto } from './dto/create-product.dto.js';
import { UpdateProductDto } from './dto/update-product.dto.js';

@Injectable()
export class ProductsService {

  private products:  CreateProductDto[] = [
    {
    productId: uuid(),
    productName: 'Papas chidas Limón',
    price: 26,
    countSeal: 23,
    provider: uuid(),
  },
  {
    productId: uuid(),
    productName: 'Papas chidas Salsa Negra',
    price: 30,
    countSeal: 15,
    provider: uuid(),
  },
  {
    productId: uuid(),
    productName: 'Papas chidas Superpicositas',
    price: 25,
    countSeal: 20,
    provider: uuid(),
  }

  ] 
  create(createProductDto: CreateProductDto) {
    if (!createProductDto.productId) createProductDto.productId = uuid(); 
    createProductDto.productId = uuid();
    createProductDto.provider = uuid();
    this.products.push(createProductDto);
    return createProductDto;
  }

  findAll() {
    return this.products;
  };

  findOne(id: string) {
    const product = this.products.find((product) => product.productId === id);
    if (!product) throw new NotFoundException();
    return product;
  };

  findByProvider(id: string){
    const productProvider = this.products.filter((provider) => provider.provider === id);
    if (!productProvider) throw new NotFoundException;
    return productProvider;
  };

  update(id: string, updateProductDto: UpdateProductDto) {
    let productsToUpdate = this.findOne(id);
    if (!productsToUpdate) throw new NotFoundException();
    productsToUpdate = {
      ...productsToUpdate,
      ...updateProductDto
    }
    this.products = this.products.map((product) => {
      if(product.productId === id ){
        product = productsToUpdate;
      }
        return product;
    })
    return productsToUpdate;
    
  };

  remove(id: string) {
    this.findOne(id);
    this.products = this.products.filter((product) => product.productId != id);
    return this.products;
  };
}
