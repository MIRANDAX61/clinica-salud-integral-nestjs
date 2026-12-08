
import {
  Controller,
  Get,
  Post,
  Body,
  UseGuards,
} from '@nestjs/common';

import {
  ApiTags,
  ApiBearerAuth,
  ApiOperation,
  ApiCreatedResponse,
  ApiOkResponse,
  ApiBadRequestResponse,
  ApiUnauthorizedResponse,
  ApiForbiddenResponse,
  ApiNotFoundResponse,
} from '@nestjs/swagger';

import { Role } from '../generated/prisma/enums.js';

import { CitasService } from './citas.service.js';
import { CreateCitaDto } from './dto/create-cita.dto.js';

import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard.js';
import { RolesGuard } from '../auth/guards/roles.guard.js';
import { Roles } from '../auth/decorators/roles.decorator.js';

@ApiTags('Citas')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard, RolesGuard)
@Controller('citas')
export class CitasController {
  constructor(private readonly citasService: CitasService) {}

  @Post()
  @Roles(Role.RECEPCIONISTA, Role.GERENCIA)
  @ApiOperation({
    summary: 'Registrar una nueva cita',
    description:
      'Crea una cita asociada a un paciente y un médico. Requiere permisos de RECEPCIONISTA o GERENCIA.',
  })
  @ApiCreatedResponse({
    description: 'Cita registrada correctamente.',
  })
  @ApiBadRequestResponse({
    description: 'Los datos enviados no cumplen las validaciones.',
  })
  @ApiUnauthorizedResponse({
    description: 'Token JWT ausente, inválido o expirado.',
  })
  @ApiForbiddenResponse({
    description: 'El usuario no tiene permisos para registrar citas.',
  })
  @ApiNotFoundResponse({
    description: 'No se encontró el paciente asociado a la cita.',
  })
  create(@Body() dto: CreateCitaDto) {
    return this.citasService.create(dto);
  }

  @Get()
  @Roles(
    Role.RECEPCIONISTA,
    Role.MEDICO,
    Role.GERENCIA,
  )
  @ApiOperation({
    summary: 'Obtener todas las citas',
    description:
      'Devuelve el listado de citas registradas. Disponible para los tres roles del sistema.',
  })
  @ApiOkResponse({
    description: 'Listado de citas obtenido correctamente.',
  })
  @ApiUnauthorizedResponse({
    description: 'Token JWT ausente, inválido o expirado.',
  })
  @ApiForbiddenResponse({
    description: 'El usuario no tiene permisos para consultar las citas.',
  })
  findAll() {
    return this.citasService.findAll();
  }
}
