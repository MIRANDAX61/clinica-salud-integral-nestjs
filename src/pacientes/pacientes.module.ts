import { Module } from '@nestjs/common';
import { PacientesService } from './pacientes.service.js';
import { PacientesController } from './pacientes.controller.js';
import { AuthModule } from '../auth/auth.module.js';

@Module({
  imports: [AuthModule],
  controllers: [PacientesController],
  providers: [PacientesService],
  exports: [PacientesService],
})
export class PacientesModule {}