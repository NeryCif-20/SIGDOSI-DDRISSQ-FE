import { email, maxLength, pattern, required, schema } from '@angular/forms/signals';
import { SaveUserData, User, UserData, UserPayload } from '../types/user-types';
import { cui } from '../../../shared/validations/cui-validator';
import { PHONE_NUMBER_PATTERN } from '../../../shared/validations/patterns';

export function toSaveUserData(user: User): SaveUserData {
  return {
    ...toUserData(user),
    status: user.status,
    role: user.role.id,
  };
}

export function toUserData({ email, cui, firstName, lastName, phoneNumber }: User): UserData {
  return {
    email,
    cui,
    firstName,
    lastName,
    phoneNumber: phoneNumber ?? '',
  };
}

export function toUserPayload({ phoneNumber, ...data }: Partial<SaveUserData>): UserPayload {
  return {
    ...data,
    phoneNumber: phoneNumber || null,
  };
}

export const userDataSchema = schema<UserData>((path) => {
  required(path.email, { message: 'El correo electrónico es obligatorio' });
  email(path.email, { message: 'El correo electrónico debe tener un formato válido' });
  maxLength(path.email, 100, {
    message: 'El correo electrónico no debe exceder los 100 caracteres',
  });
  required(path.cui, { message: 'El CUI es obligatorio' });
  cui(path.cui, { message: 'El CUI debe tener un formato válido' });
  required(path.firstName, { message: 'Los nombres son obligatorios' });
  maxLength(path.firstName, 50, {
    message: 'Los nombres no deben exceder los 50 caracteres',
  });
  required(path.lastName, { message: 'Los apellidos son obligatorios' });

  maxLength(path.lastName, 50, {
    message: 'Los apellidos no deben exceder los 50 caracteres',
  });
  pattern(path.phoneNumber, PHONE_NUMBER_PATTERN, {
    message: 'El número de teléfono debe tener un formato válido',
  });
});
