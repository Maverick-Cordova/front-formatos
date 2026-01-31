import { Routes } from '@angular/router';
import { DashboardComponent } from './module/dashboard/dashboard/dashboard.component';
import { authGuard } from './auth/login/auth/auth.guard';
import { LoginComponent } from './auth/login/login/login.component';
import { FormtCapacitacionComponent } from './module/capacitación/formt-capacitacion/formt-capacitacion.component';
import { FromtProductosCientificosComponent } from './module/productos-cientificos/fromt-productos-cientificos/fromt-productos-cientificos.component';
import { FromtConfiguracionComponent } from './module/configuracion/fromt-configuracion/fromt-configuracion.component';
import { NavVerticalComponent } from './nav-vertical/nav-vertical/nav-vertical.component';
import { roleGuard } from './auth/login/auth/role.guard';

export const routes: Routes = [


    {
        path: '',
        component: NavVerticalComponent,
        canActivate: [authGuard],
        children: [
            {
                path: 'formato3',
                component: FormtCapacitacionComponent,
                canActivate: [authGuard]

            },
            {
                path: 'formato2',
                component: FromtProductosCientificosComponent,
                canActivate: [authGuard]

            },
            {
                path: 'dashboard',
                component: DashboardComponent,
                canActivate: [authGuard]
            },
            {
                path: 'configuracion',
                component: FromtConfiguracionComponent,
                canActivate: [authGuard, roleGuard],
                data: 
                {
                    roles: ['Gestora']
                }

            }
        ]
    },
     {
        path: 'login',
        component: LoginComponent,
    },
    

];
