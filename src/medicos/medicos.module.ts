import { Module } from '@nestjs/common';
import { MedicosService } from './medicos.service.js';
import { MedicosController } from './medicos.controller.js';
import { AuthModule } from '../auth/auth.module.js';

@Module({
  imports: [AuthModule],
  controllers: [MedicosController],
  providers: [MedicosService],
})
export class MedicosModule {}