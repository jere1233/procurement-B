export interface IUser {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  roleId: string;
  role?: IRole;
  isActive: boolean;
}

export interface IRole {
  id: string;
  name: string;
  permissions: IPermission[];
}

export interface IPermission {
  id: string;
  name: string;
}

export interface IJwtPayload {
  sub: string;
  email: string;
  roleId: string;
  roleName: string;
  permissions: string[];
}