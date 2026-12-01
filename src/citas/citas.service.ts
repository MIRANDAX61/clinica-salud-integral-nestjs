
import {
  Injectable,
  BadRequestException,
} from '@nestjs/common';

import { PrismaService } from '../prisma/prisma.service.js';
import { PacientesService } from '../pacientes/pacientes.service.js';

@Injectable()
export class CitasService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly pacientesService: PacientesService,
  ) {}

  async create(data: {
    paciente_id: number;
    medico_id: number;
    fecha_hora: string;
  }) {
    // Verificamos que el paciente exista reutilizando PacientesService
    await this.pacientesService.findOne(data.paciente_id);

    const fechaHora = new Date(data.fecha_hora);

    if (Number.isNaN(fechaHora.getTime())) {
      throw new BadRequestException('La fecha y hora de la cita no son válidas');
    }

    return this.prisma.cita.create({
      data: {
        paciente_id: data.paciente_id,
        medico_id: data.medico_id,
        fecha_hora: fechaHora,
      },
    });
  }

  findAll() {
    return this.prisma.cita.findMany({
      include: {
        paciente: true,
      },
    });
  }
}
