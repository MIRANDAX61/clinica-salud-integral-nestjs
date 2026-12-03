
import {
  CanActivate,
  ExecutionContext,
  Injectable,
  UnauthorizedException,
  InternalServerErrorException,
} from '@nestjs/common';

import { ConfigService } from '@nestjs/config';
import jwt from 'jsonwebtoken';
import { Role } from '../../generated/prisma/enums.js';

interface AuthenticatedRequest {
  headers: {
    authorization?: string;
  };
  user?: {
    id: number;
    email: string;
    role: Role;
  };
}

@Injectable()
export class JwtAuthGuard implements CanActivate {
  constructor(private readonly configService: ConfigService) {}

  canActivate(context: ExecutionContext): boolean {
    const request =
      context.switchToHttp().getRequest<AuthenticatedRequest>();

    const authHeader = request.headers.authorization;

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      throw new UnauthorizedException('Token no proporcionado');
    }

    const token = authHeader.slice(7).trim();

    if (!token) {
      throw new UnauthorizedException('Token no proporcionado');
    }

    const secret = this.configService.get<string>('JWT_SECRET');

    if (!secret) {
      throw new InternalServerErrorException(
        'JWT_SECRET no está configurado',
      );
    }

    try {
      const payload = jwt.verify(token, secret);

      if (
        typeof payload === 'string' ||
        typeof payload.id !== 'number' ||
        typeof payload.email !== 'string' ||
        typeof payload.role !== 'string' ||
        !Object.values(Role).includes(payload.role as Role)
      ) {
        throw new UnauthorizedException('Token inválido');
      }

      request.user = {
        id: payload.id,
        email: payload.email,
        role: payload.role as Role,
      };

      return true;
    } catch (error) {
      if (error instanceof UnauthorizedException) {
        throw error;
      }

      throw new UnauthorizedException('Token inválido o expirado');
    }
  }
}
