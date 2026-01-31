import { CanActivateFn, Router } from '@angular/router';

export const authGuard: CanActivateFn = (route, state) => {
  let token: string | null = null;
  if (typeof window !== 'undefined' && window.localStorage) {
    token = localStorage.getItem('token');
  }
  const router = (typeof window !== 'undefined' && (window as any).ng?.injector?.get(Router)) ?? undefined;

  if (!token && router) {
    router.navigate(['/login']);
    return false;
  }
  return !!token;
};