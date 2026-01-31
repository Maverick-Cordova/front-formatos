import { ActivatedRouteSnapshot, CanActivateFn } from "@angular/router";

export const roleGuard: CanActivateFn = (route: ActivatedRouteSnapshot) => {
    const roleAuth = route.data['roles'];
    let usuario: any = {};
    if (typeof window !== 'undefined' && window.localStorage) {
        usuario = JSON.parse(localStorage.getItem('usuario') || '{}');
    }
    return roleAuth.includes(usuario.rol);
}