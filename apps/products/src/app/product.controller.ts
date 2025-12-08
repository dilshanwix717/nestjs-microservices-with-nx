// apps/products/src/app/product.controller.ts
import { Controller } from '@nestjs/common';
//import { ProductServiceControllerMethods } from 'types/proto/products';
import { ProductServiceControllerMethods } from '../../../../types/proto/products';
@Controller('product')
@ProductServiceControllerMethods()
export class ProductController {}
