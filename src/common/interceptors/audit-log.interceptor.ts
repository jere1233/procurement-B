import {
  Injectable,
  NestInterceptor,
  ExecutionContext,
  CallHandler,
} from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { Observable } from 'rxjs';
import { tap } from 'rxjs/operators';
import { AUDIT_LOG_KEY, AuditLogMetadata } from '../decorators/audit-log.decorator';
import { AuditService } from '../../modules/audit/audit.service';

@Injectable()
export class AuditLogInterceptor implements NestInterceptor {
  constructor(
    private readonly reflector: Reflector,
    private readonly auditService: AuditService,
  ) {}

  intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
    const auditMetadata = this.reflector.get<AuditLogMetadata>(
      AUDIT_LOG_KEY,
      context.getHandler(),
    );

    if (!auditMetadata) {
      return next.handle();
    }

    const request = context.switchToHttp().getRequest();
    const { user, ip, body, method, url } = request;

    return next.handle().pipe(
      tap(async (response) => {
        if (user) {
          await this.auditService.createLog({
            userId: user.sub,
            action: auditMetadata.action,
            entityType: auditMetadata.entityType,
            entityId: response?.id || body?.id || 'N/A',
            changes: body,
            ipAddress: ip,
            userAgent: request.headers['user-agent'],
          });
        }
      }),
    );
  }
}