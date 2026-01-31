import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../../env/environment';
import { Login, LoginResponse } from '../interfaces/auth.interfaces';
import { Observable } from 'rxjs';
import { DataResponse } from '../../../core/models/data-response.model';

@Injectable({
  providedIn: 'root'
})
export class ServiceService {

  htpp = inject(HttpClient);
  private apiUrl = environment.apiUrl;

  login(data: any){
    return this.htpp.post<LoginResponse>(
      `${this.apiUrl}/autenticacion/iniciar-sesion`, data
    )
  };


  guardarLogin(token: string, usuario?: any){
    localStorage.setItem('token', token);
    if(usuario){
      localStorage.setItem('usuario', JSON.stringify(usuario));
    }
  }

  getToken(){
    return localStorage.getItem('token');
  }

 
  tokenOut(){
    localStorage.removeItem('token');
  }

  get usuario(){
    return JSON.parse(localStorage.getItem('usuario') || '{}');
  }

  tieneRol(roles: string[]): boolean{
    return roles.includes(this.usuario?.rol);
  }



}
