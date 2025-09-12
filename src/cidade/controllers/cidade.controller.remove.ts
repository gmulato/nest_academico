import { Controller, Delete, Param, HttpCode, HttpStatus, ParseIntPipe } from "@nestjs/common";
import { CidadeServiceRemove } from "../service/cidade.service.remove";
import { ROUTE } from "src/cummons/constants/url.sistema";

@Controller(ROUTE.CIDADE.BASE)
export class CidadeControllerRemove{

  constructor(private readonly cidadeServiceRemove : CidadeServiceRemove){}

  @HttpCode(HttpStatus.OK)
  @Delete(ROUTE.CIDADE.DELETE)
  remove(@Param('id', ParseIntPipe) id:number){
    return this.cidadeServiceRemove.remove(id);
  }
}