import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';

export const registerGuardGuard: CanActivateFn = (route, state) => {
  let router = inject(Router)
  let isLoggedIn = localStorage.getItem('loggedIn')
  if(!isLoggedIn){
    router.navigate(['/login'])
    return false;
  }
  return true;
};
