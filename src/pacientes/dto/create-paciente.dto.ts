
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import {
  IsDateString,
  IsEmail,
  IsNotEmpty,
  IsOptional,
  IsString,
} from 'class-validator';

export class CreatePacienteDto {
  @ApiProperty({
    description: 'Nombre del paciente',
    example: 'María',
  })
  @IsString()
  @IsNotEmpty({ message: 'El nombre es obligatorio' })
  nombre!: string;

  @ApiProperty({
    description: 'Apellido del paciente',
    example: 'García',
  })
  @IsString()
  @IsNotEmpty({ message: 'El apellido es obligatorio' })
  apellido!: string;

  @ApiProperty({
    description: 'Correo electrónico del paciente',
    example: 'maria.garcia@gmail.com',
  })
  @IsEmail({}, { message: 'El correo no tiene un formato válido' })
  correo!: string;

  @ApiPropertyOptional({
    description: 'Carnet de identidad del paciente',
    example: '1234567',
  })
  @IsOptional()
  @IsString()
  @IsNotEmpty()
  carnet_identidad?: string;

  @ApiPropertyOptional({
    description: 'Número de teléfono del paciente',
    example: '70012345',
  })
  @IsOptional()
  @IsString()
  @IsNotEmpty()
  telefono?: string;

  @ApiProperty({
    description: 'Fecha de nacimiento del paciente',
    example: '2002-05-15',
  })
  @IsDateString(
    {},
    { message: 'La fecha de nacimiento debe ser una fecha válida' },
  )
  fecha_nacimiento!: string;
}
