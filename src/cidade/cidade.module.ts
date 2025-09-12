import { Module } from '@nestjs/common';
import { CidadeControllerFindAll } from './controllers/cidade.controller.findall';
import { CidadeControllerFindOne } from './controllers/cidade.controller.findone';
import { CidadeControllerCreate } from './controllers/cidade.controller.create';
import { CidadeControllerUpdate } from './controllers/cidade.controller.update';
import { CidadeControllerRemove } from './controllers/cidade.controller.remove';
import { CidadeServiceCreate } from './service/cidade.service.create';
import { CidadeServiceUpdate } from './service/cidade.service.update';
import { CidadeServiceFindAll } from './service/cidade.service.findall';
import { CidadeServiceFindOne } from './service/cidade.service.findone';
import { CidadeServiceRemove } from './service/cidade.service.remove';

const cidadeControllers = [
    CidadeControllerFindAll,
    CidadeControllerFindOne,
    CidadeControllerCreate,
    CidadeControllerUpdate,
    CidadeControllerRemove,
];
const cidadeServices=[
  CidadeServiceCreate,
  CidadeServiceUpdate,
  CidadeServiceFindAll,
  CidadeServiceFindOne,
  CidadeServiceRemove,
]

@Module({
  imports: [],
  controllers: [
    ...cidadeControllers,
  ],
  providers: [
    ...cidadeServices,
  ],
  exports:[
    ...cidadeServices,
  ]
})
export class CidadeModule {}
