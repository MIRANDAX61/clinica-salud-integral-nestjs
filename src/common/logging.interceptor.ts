
import {
  CallHandler,
  ExecutionContext,
  Injectable,
  Logger,
  NestInterceptor,
} from '@nestjs/common';

import { Observable } from 'rxjs';
import { finalize } from 'rxjs/operators';

@Injectable()
export class LoggingInterceptor implements NestInterceptor {
  private readonly logger = new Logger('HTTP');

  intercept(
    context: ExecutionContext,
    next: CallHandler,
  ): Observable<any> {
    const request = context.switchToHttp().getRequest();
    const { method, url } = request;

    const start = Date.now();

    this.logger.log(`Iniciando: ${method} ${url}`);

    return next.handle().pipe(
      finalize(() => {
        const ms = Date.now() - start;

        this.logger.log(
          `Finalizado: ${method} ${url} — ${ms}ms`,
        );
      }),
    );
  }
}
