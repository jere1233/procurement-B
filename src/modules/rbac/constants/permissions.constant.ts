import { UserRole } from './roles.constant';

export enum Permission {
  // User Management
  CREATE_USER = 'CREATE_USER',
  UPDATE_USER = 'UPDATE_USER',
  DELETE_USER = 'DELETE_USER',
  VIEW_USERS = 'VIEW_USERS',
  ASSIGN_ROLES = 'ASSIGN_ROLES',

  // Vendor Management
  CREATE_VENDOR = 'CREATE_VENDOR',
  UPDATE_VENDOR = 'UPDATE_VENDOR',
  DELETE_VENDOR = 'DELETE_VENDOR',
  VIEW_VENDORS = 'VIEW_VENDORS',
  VERIFY_VENDOR = 'VERIFY_VENDOR',
  BLACKLIST_VENDOR = 'BLACKLIST_VENDOR',

  // Tender Management
  CREATE_TENDER = 'CREATE_TENDER',
  UPDATE_TENDER = 'UPDATE_TENDER',
  DELETE_TENDER = 'DELETE_TENDER',
  VIEW_TENDERS = 'VIEW_TENDERS',
  PUBLISH_TENDER = 'PUBLISH_TENDER',
  CLOSE_TENDER = 'CLOSE_TENDER',
  AWARD_TENDER = 'AWARD_TENDER',

  // Bid Management
  SUBMIT_BID = 'SUBMIT_BID',
  VIEW_BIDS = 'VIEW_BIDS',
  EVALUATE_BID = 'EVALUATE_BID',
  AWARD_BID = 'AWARD_BID',

  // Expenditure Management
  CREATE_BUDGET = 'CREATE_BUDGET',
  ALLOCATE_FUNDS = 'ALLOCATE_FUNDS',
  APPROVE_DISBURSEMENT = 'APPROVE_DISBURSEMENT',
  DISBURSE_FUNDS = 'DISBURSE_FUNDS',
  VIEW_EXPENDITURE = 'VIEW_EXPENDITURE',

  // Risk & Intelligence
  VIEW_RISK_SCORES = 'VIEW_RISK_SCORES',
  VIEW_ANOMALIES = 'VIEW_ANOMALIES',
  RESOLVE_ANOMALIES = 'RESOLVE_ANOMALIES',

  // Audit
  VIEW_AUDIT_LOGS = 'VIEW_AUDIT_LOGS',
  EXPORT_AUDIT_LOGS = 'EXPORT_AUDIT_LOGS',

  // Reports
  GENERATE_REPORTS = 'GENERATE_REPORTS',
  EXPORT_REPORTS = 'EXPORT_REPORTS',
}

// Default permissions for each role
export const ROLE_PERMISSIONS: Record<UserRole, Permission[]> = {
  [UserRole.SUPER_ADMIN]: Object.values(Permission),
  
  [UserRole.PROCUREMENT_OFFICER]: [
    Permission.VIEW_USERS,
    Permission.CREATE_VENDOR,
    Permission.UPDATE_VENDOR,
    Permission.VIEW_VENDORS,
    Permission.VERIFY_VENDOR,
    Permission.CREATE_TENDER,
    Permission.UPDATE_TENDER,
    Permission.VIEW_TENDERS,
    Permission.PUBLISH_TENDER,
    Permission.CLOSE_TENDER,
    Permission.VIEW_BIDS,
    Permission.EVALUATE_BID,
    Permission.AWARD_BID,
    Permission.VIEW_RISK_SCORES,
    Permission.VIEW_ANOMALIES,
    Permission.GENERATE_REPORTS,
  ],
  
  [UserRole.FINANCE_CONTROLLER]: [
    Permission.VIEW_VENDORS,
    Permission.VIEW_TENDERS,
    Permission.VIEW_BIDS,
    Permission.CREATE_BUDGET,
    Permission.ALLOCATE_FUNDS,
    Permission.APPROVE_DISBURSEMENT,
    Permission.DISBURSE_FUNDS,
    Permission.VIEW_EXPENDITURE,
    Permission.VIEW_RISK_SCORES,
    Permission.GENERATE_REPORTS,
    Permission.EXPORT_REPORTS,
  ],
  
  [UserRole.AUDITOR]: [
    Permission.VIEW_USERS,
    Permission.VIEW_VENDORS,
    Permission.VIEW_TENDERS,
    Permission.VIEW_BIDS,
    Permission.VIEW_EXPENDITURE,
    Permission.VIEW_RISK_SCORES,
    Permission.VIEW_ANOMALIES,
    Permission.VIEW_AUDIT_LOGS,
    Permission.EXPORT_AUDIT_LOGS,
    Permission.GENERATE_REPORTS,
    Permission.EXPORT_REPORTS,
  ],
  
  [UserRole.VENDOR]: [
    Permission.VIEW_TENDERS,
    Permission.SUBMIT_BID,
  ],
  
  [UserRole.VIEWER]: [
    Permission.VIEW_TENDERS,
    Permission.VIEW_VENDORS,
  ],
};