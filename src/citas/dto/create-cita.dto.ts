
import { ApiProperty } from '@nestjs/swagger';
import {
  IsDateString,
  IsInt,
  IsPositive,
} from 'class-validator';

export class CreateCitaDto {
  @ApiProperty({
    description: 'ID del paciente asociado a la cita. Debe ser un entero positivo.',
    example: 7,
    minimum: 1,
  })
  @IsInt()
  @IsPositive()
  paciente_id!: number;

  @ApiProperty({
    description: 'ID del médico asignado a la cita. Debe ser un entero positivo.',
    example: 1,
    minimum: 1,
  })
  @IsInt()
  @IsPositive()
  medico_id!: number;

  @ApiProperty({
    description: 'Fecha y hora de la cita en formato ISO 8601.',
    example: '2026-12-10T10:00:00-04:00',
    format: 'date-time',
  })
  @IsDateString()
  fecha_hora!: string;
}
