import {
  ArgumentsHost,
  Catch,
  ConflictException,
  ExceptionFilter,
  HttpException,
  InternalServerErrorException,
  NotFoundException,
} from '@nestjs/common';

import { HttpAdapterHost } from '@nestjs/core';
import { Prisma } from '../generated/prisma/client.js';

@Catch(Prisma.PrismaClientKnownRequestError)
export class PrismaExceptionFilter implements ExceptionFilter {
  constructor(
    private readonly httpAdapterHost: HttpAdapterHost,
  ) {}

  catch(
    exception: Prisma.PrismaClientKnownRequestError,
    host: ArgumentsHost,
  ): void {
    const { httpAdapter } = this.httpAdapterHost;
    const ctx = host.switchToHttp();
    const response = ctx.getResponse();

    let mappedException: HttpException;

    switch (exception.code) {
      case 'P2002':
        mappedException = new ConflictException(
          'Ya existe un registro con ese valor único',
        );
        break;

      case 'P2025':
        mappedException = new NotFoundException(
          'Registro no encontrado',
        );
        break;

      default:
        mappedException = new InternalServerErrorException(
          'Error interno de base de datos',
        );
    }

    httpAdapter.reply(
      response,
      mappedException.getResponse(),
      mappedException.getStatus(),
    );
  }
}