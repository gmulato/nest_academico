import { Body, Controller, Param, HttpCode, HttpStatus, Put, ParseIntPipe  } from "@nestjs/common";
import { CidadeRequest } from "../dto/request/cidade.request";
import { CidadeServiceUpdate } from "../service/cidade.service.update";
import { ROUTE } from "src/cummons/constants/url.sistema";

@Controller(ROUTE.CIDADE.BASE)
export class CidadeControllerUpdate{

  constructor(private readonly cidadeServiceUpdate: CidadeServiceUpdate){}

  @HttpCode(HttpStatus.OK)
  @Put(ROUTE.CIDADE.UPDATE)
  update(@Param('id', ParseIntPipe) id: number, @Body() cidadeRequest:CidadeRequest){
    
    const response = this.cidadeServiceUpdate.update(id, cidadeRequest);
    return response;
  }
}