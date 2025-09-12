import { Injectable } from "@nestjs/common";
import { tabelaCidade } from "./tabela.service";

@Injectable()
export class CidadeServiceRemove{

  private cidade = tabelaCidade;
  constructor(){}

  remove(id:number){
    const cidadeIndex = this.cidade.findIndex((c) => c.idCidade === id);
    this.cidade.splice(cidadeIndex, 1);
    return this.cidade;
  }
}