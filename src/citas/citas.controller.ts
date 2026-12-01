
import {
  Controller,
  Get,
  Post,
  Body,
} from '@nestjs/common';

import { CitasService } from './citas.service.js';

@Controller('citas')
export class CitasController {
  constructor(private readonly citasService: CitasService) {}

  @Post()
  create(
    @Body()
    body: {
      paciente_id: number;
      medico_id: number;
      fecha_hora: string;
    },
  ) {
    return this.citasService.create(body);
  }

  @Get()
  findAll() {
    return this.citasService.findAll();
  }
}
