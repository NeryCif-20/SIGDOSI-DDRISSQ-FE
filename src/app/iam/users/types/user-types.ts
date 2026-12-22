import { Pageable } from '../../../shared/types/pagination-types';
import { Role } from '../../roles/types/role-types';

export const USER_STATUSES = ['ACTIVE', 'DISABLED', 'PENDING'] as const;

export type UserStatus = (typeof USER_STATUSES)[number];

export const USER_STATUS_LABELS: Record<UserStatus, string> = {
  ACTIVE: 'Activo',
  DISABLED: 'Desactivado',
  PENDING: 'Pendiente',
};

export interface UserData {
  email: string;
  cui: string;
  firstName: string;
  lastName: string;
  phoneNumber: string;
}

export interface SaveUserData extends UserData {
  role: string;
  status: UserStatus | null;
}

export interface User extends Omit<UserData, 'phoneNumber'> {
  id: string;
  avatar: string | null;
  status: UserStatus;
  role: Role;
  phoneNumber: string | null;
}

export interface UserPayload extends Omit<Partial<SaveUserData>, 'phoneNumber'> {
  phoneNumber: string | null;
}

export interface UserQueryParams extends Pageable<UserSortValue> {
  search?: string;
  statuses?: UserStatus[];
  roles?: string[];
}

export interface UserStatusOption {
  value: UserStatus;
  label: string;
}

export const USER_AVATAR_MIME_TYPES = ['image/jpeg', 'image/png', 'image/webp'] as const;
export const USER_AVATAR_MAX_SIZE = 3 * 1024 * 1024;

export interface UserAvatarData {
  avatar: File | null;
}

export interface UserPasswordData {
  currentPassword: string;
  newPassword: string;
  confirmNewPassword: string;
}

interface CreateUserContext {
  action: 'create';
}

interface UpdateUserContext {
  action: 'update';
  user: User;
}

export type SaveUserContext = CreateUserContext | UpdateUserContext;

export const USER_STATUS_OPTIONS: UserStatusOption[] = (
  Object.entries(USER_STATUS_LABELS) as [UserStatus, string][]
).map(([value, label]) => ({ value, label }));

export const USER_SORT_VALUES = [
  'email,asc',
  'email,desc',
  'profile.cui,asc',
  'profile.cui,desc',
  'profile.fullName,asc',
  'profile.fullName,desc',
  'profile.phoneNumber,asc',
  'profile.phoneNumber,desc',
] as const;

export type UserSortValue = (typeof USER_SORT_VALUES)[number];
