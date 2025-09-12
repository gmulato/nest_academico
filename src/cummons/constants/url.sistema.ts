import { ALUNO, CIDADE, PROFESSOR, USUARIO } from "./constants.sistema";

export const SERVIDOR = "http://localhost:8000";
export const CLIENTE = "http://localhost:3000";

const ROTA_SISTEMA = 'rest/sistema';
const ROTA_AUTH = 'rest/auth';

const LIST = 'listar';
const CREATE = 'criar';
const BY_ID = 'buscar';
const UPDATE = 'alterar';
const DELETE = 'excluir';

function gerarRotasSistema(entity:string){
  const base = `/${ROTA_SISTEMA}/${entity}`;
  return {
    BASE: base,
    LIST: `/${LIST}`,
    CREATE: `/${CREATE}`,
    BY_ID: `/${BY_ID}/:id`,
    UPDATE: `/${UPDATE}/:id`,
    DELETE: `/${DELETE}/:id`,
  }
}

export const ROUTE = {
  USUARIO: gerarRotasSistema(USUARIO),
  PROFESSOR: gerarRotasSistema(PROFESSOR),
  CIDADE: gerarRotasSistema(CIDADE),
  ALUNO: gerarRotasSistema(ALUNO),
};

//criar rotas de forma dinamica para os endpoints
//recurso, URLs, URL...
//Concatena  strings para forma as rotas: rest/sistema

//http://localhost:8000/api/sistema/cidade/listar

//http://localhost:8000/rest/sistema - rota base
