import { Injectable } from "@nestjs/common";
import { tabelaCidade } from "./tabela.service";

@Injectable()
export class CidadeServiceFindAll{

  private cidades = tabelaCidade;
  constructor(){}

  findAll(){
    return this.cidades;
  }
}