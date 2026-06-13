import { ResolveFn } from '@angular/router';
import { UserApiService } from './user-api/user-api.service';
import { inject } from '@angular/core';

export const userResolver: ResolveFn<any> = (route, state) => {
  const service = inject(UserApiService);
  return service.getUsers();
};
