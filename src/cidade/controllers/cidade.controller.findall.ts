import { Controller, Get, HttpCode, HttpStatus } from '@nestjs/common';
import { CidadeServiceFindAll } from '../service/cidade.service.findall';
import { ROUTE } from 'src/cummons/constants/url.sistema';

@Controller(ROUTE.CIDADE.BASE)
export class CidadeControllerFindAll {

  constructor(private readonly cidadeServiceFindAll : CidadeServiceFindAll){}
  
  @HttpCode(HttpStatus.OK)
  @Get(ROUTE.CIDADE.LIST)
  findAll() {
    return this.cidadeServiceFindAll.findAll();
  }
}
