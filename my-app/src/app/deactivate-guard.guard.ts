import { CanDeactivateFn } from '@angular/router';

export const deactivateGuardGuard: CanDeactivateFn<any> = (component) => {
  return component.canExit
    ? component.canExit()
    : true;
};