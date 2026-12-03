import {
  Controller,
  Get,
  Post,
  Body,
} from '@nestjs/common';

import {
  ApiTags,
  ApiOperation,
} from '@nestjs/swagger';

import { CitasService } from './citas.service.js';
import { CreateCitaDto } from './dto/create-cita.dto.js';

@ApiTags('Citas')
@Controller('citas')
export class CitasController {
  constructor(private readonly citasService: CitasService) {}

  @Post()
  @ApiOperation({
    summary: 'Registrar una nueva cita',
    description: 'Crea una cita asociada a un paciente y un médico.',
  })
  create(@Body() dto: CreateCitaDto) {
    return this.citasService.create(dto);
  }

  @Get()
  @ApiOperation({
    summary: 'Obtener todas las citas',
    description: 'Devuelve el listado de citas registradas.',
  })
  findAll() {
    return this.citasService.findAll();
  }
}
