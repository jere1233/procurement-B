export interface IAuditLog {
  userId: string;
  action: string;
  entityType: string;
  entityId: string;
  changes?: any;
  ipAddress: string;
  userAgent?: string;
}