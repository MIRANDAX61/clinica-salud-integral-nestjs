import { ApiProperty } from '@nestjs/swagger';
import { IsDateString, IsInt } from 'class-validator';

export class CreateCitaDto {
  @ApiProperty({
    description: 'ID del paciente asociado a la cita',
    example: 7,
  })
  @IsInt()
  paciente_id!: number;

  @ApiProperty({
    description: 'ID del médico asignado a la cita',
    example: 1,
  })
  @IsInt()
  medico_id!: number;

  @ApiProperty({
    description: 'Fecha y hora de la cita en formato ISO 8601',
    example: '2026-12-10T10:00:00-04:00',
  })
  @IsDateString()
  fecha_hora!: string;
}
