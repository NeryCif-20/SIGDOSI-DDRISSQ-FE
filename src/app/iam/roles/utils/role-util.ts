import { Role, RoleData } from '../types/role-types';

export function toRoleData({ name, description, permissions }: Role): RoleData {
  return {
    name,
    description: description ?? '',
    permissions: permissions.map((permission) => permission.id),
  };
}

export function toRole({ name, description, permissions }: Partial<RoleData>) {
  return {
    name,
    description: description || null,
    permissions,
  };
}
