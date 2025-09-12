import { Body, Controller, HttpCode, HttpStatus, Post } from '@nestjs/common';
import { CidadeRequest } from '../dto/request/cidade.request';
import { CidadeServiceCreate } from '../service/cidade.service.create';
import { ROUTE } from 'src/cummons/constants/url.sistema';

@Controller(ROUTE.CIDADE.BASE)
export class CidadeControllerCreate {

  constructor(private readonly cidadeServiceCreate: CidadeServiceCreate){}

  @HttpCode(HttpStatus.CREATED)
  @Post(ROUTE.CIDADE.CREATE)
  create(@Body() cidadeRequest: CidadeRequest) {
    const response = this.cidadeServiceCreate.create(cidadeRequest);
    return response;
  }
}
