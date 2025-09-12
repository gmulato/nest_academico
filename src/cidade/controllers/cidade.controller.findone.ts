import { Controller, Get, HttpCode, HttpStatus, Param, ParseIntPipe } from '@nestjs/common';
import { CidadeServiceFindOne } from '../service/cidade.service.findone';
import { ROUTE } from 'src/cummons/constants/url.sistema';

@Controller(ROUTE.CIDADE.BASE)
export class CidadeControllerFindOne {
  constructor(private readonly cidadeServiceFindOne : CidadeServiceFindOne){}

  @HttpCode(HttpStatus.OK)
  @Get(ROUTE.CIDADE.BY_ID)
  findOne(@Param('id', ParseIntPipe) id: number) { //ParseIntPipe converte em inteiro
    const cidade = this.cidadeServiceFindOne.findOne(id);// + converte a string para um number
    return cidade;
  }
}
