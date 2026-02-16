import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import { IAuditLog } from '../../common/interfaces/audit.interface';

@Injectable()
export class AuditService {
  constructor(private prisma: PrismaService) {}

  async createLog(auditLog: IAuditLog) {
    try {
      return await this.prisma.auditLog.create({
        data: auditLog,
      });
    } catch (error) {
      console.error('Failed to create audit log:', error);
      return null;
    }
  }

  async getLogsForUser(userId: string, limit = 50) {
    return this.prisma.auditLog.findMany({
      where: { userId },
      orderBy: { timestamp: 'desc' },
      take: limit,
    });
  }

  async getLogsForEntity(entityType: string, entityId: string) {
    return this.prisma.auditLog.findMany({
      where: {
        entityType,
        entityId,
      },
      orderBy: { timestamp: 'desc' },
    });
  }
}