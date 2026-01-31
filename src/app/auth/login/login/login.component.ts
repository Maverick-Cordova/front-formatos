import { Component, inject } from '@angular/core';
import { ServiceService } from '../service/service.service';
import { Router, RouterOutlet } from '@angular/router';
import { Login } from '../interfaces/auth.interfaces'
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-login',
  imports: [FormsModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent {

  loginService = inject(ServiceService);
  router = inject(Router); 
  login: Login = {
    correo: '',
    contrasena: ''
  };
  
  loginn(){
    const data = {
      correo: this.login.correo, 
      contrasena: this.login.contrasena 
    };
    //console.log('Intentando login con:', data);
    this.loginService.login(data).subscribe({
      next: (res) => {
        console.log('Respuesta login:', res);
        this.loginService.guardarLogin(res.token, res.usuario);
        console.log('Token y usuario guardados:', localStorage.getItem('token'), localStorage.getItem('usuario'));
        this.router.navigateByUrl('/dashboard');
        console.log('Navegando a /dashboard');
      },
      error: (err: unknown) => console.log('Da error el login', err)
    });
  }
}
