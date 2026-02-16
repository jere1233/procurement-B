import { SetMetadata } from '@nestjs/common';
import { Permission } from '../../modules/rbac/constants/permissions.constant';

export const PERMISSIONS_KEY = 'permissions';
export const Permissions = (...permissions: Permission[]) =>
  SetMetadata(PERMISSIONS_KEY, permissions);