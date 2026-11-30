import { Pipe, PipeTransform } from '@angular/core';
import { User } from '../types/user-types';

@Pipe({
  name: 'fullName',
})
export class FullNamePipe implements PipeTransform {
  transform({ firstName, lastName }: Pick<User, 'firstName' | 'lastName'>): string {
    return `${firstName} ${lastName}`;
  }
}
