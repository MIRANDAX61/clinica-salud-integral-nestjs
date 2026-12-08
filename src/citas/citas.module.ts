
import { Module } from '@nestjs/common';

import { AuthModule } from '../auth/auth.module.js';
import { PacientesModule } from '../pacientes/pacientes.module.js';

import { CitasController } from './citas.controller.js';
import { CitasService } from './citas.service.js';

@Module({
  imports: [
    AuthModule,
    PacientesModule,
  ],
  controllers: [CitasController],
  providers: [CitasService],
})
export class CitasModule {}
