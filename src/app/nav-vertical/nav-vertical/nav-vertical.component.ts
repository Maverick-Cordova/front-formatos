import { CommonModule } from '@angular/common';
import { Component, HostListener, Inject, OnInit, PLATFORM_ID  } from '@angular/core';
import { Router, RouterModule, RouterOutlet } from '@angular/router';
import { NavItem } from '../interfaces/nav-vertical.interfaces';
import { isPlatformBrowser } from '@angular/common';
import { ServiceService } from '../../auth/login/service/service.service';

@Component({
  selector: 'app-nav-vertical',
  imports: [RouterModule, CommonModule, RouterOutlet],
  templateUrl: './nav-vertical.component.html',
  styleUrl: './nav-vertical.component.css'
})
export class NavVerticalComponent implements OnInit{
  isOpen = false;
  isMobile = false;
  esLogin = false;
  navItems: NavItem[] = [];
  puedeVerConfiguracion = false;

  constructor(@Inject(PLATFORM_ID) private platformId: Object, private router: Router, private serviceService: ServiceService) {
    if (isPlatformBrowser(this.platformId)) {
      this.isMobile = window.innerWidth < 768;
    }
    this.router.events.subscribe(() => {
      this.esLogin = this.router.url === '/login';
    });
    this.esLogin = this.router.url === '/login';
  }
  ngOnInit(): void {
    this.puedeVerConfiguracion = this.serviceService.tieneRol(['Gestora']);

      this.navItems = [
        {
          label: 'Dashboard',
          route: '/dashboard',
          icon: 'dashboard',
        },
        {
          label: 'Capacitaciones',
          icon: 'capacitacion',
          route: '/formato3'
        },
        {
          label: 'Publicación de Artículo',
          icon: 'productos',
          route: '/formato2'
          
        }
      ];
      if(this.puedeVerConfiguracion){
        this.navItems.push({
          label: 'Configuración',
          route: '/configuracion',
          icon: 'configuracion',
        });
      }
  }



  toggle() {
    this.isOpen = !this.isOpen;
  }

  @HostListener('window:resize')
  onResize() {
    this.isMobile = window.innerWidth < 768;
  }

  navigate(route?: string) {
    if (route) {
      this.isOpen = false;
    }
  }

  close(){
    localStorage.removeItem('token');
    localStorage.removeItem('usuario');
    this.router.navigate(['/login'])
  }
}