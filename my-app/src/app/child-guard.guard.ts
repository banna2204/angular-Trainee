import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';

export const childGuardGuard: CanActivateFn = (route, state) => {
  let router = inject(Router);
    const isAuthenticated = localStorage.getItem('isLoggedIn') ;
    if (isAuthenticated == 'false') {
      alert('You are not authenticated. Please log in to access this page.');
      router.navigate(['guard/login']);
      return false;
    }
    return true;
};
