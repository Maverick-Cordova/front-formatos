import { Injectable } from '@angular/core';
import { environment } from '../../../../env/environment';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { DataResponse } from '../../../core/models/data-response.model';

@Injectable({
  providedIn: 'root'
})
export class UsuarioServiceService {

  private baseUrl =  environment.apiUrl;

  constructor(private http: HttpClient) { }

  obtenerPlantilla(): Observable<DataResponse<any[]>>{
    return this.http.get<DataResponse<any[]>>(this.baseUrl + '/usuarios/plantilla');
  }
  
  // obtener plantillas disponibles
  getPlantillas(): Observable<any> {
    return this.http.get(`${this.baseUrl}/usuarios/plantilla`);
  }
  
  // registrar envio de formato
  registrarEnvio(data: any): Observable<any> {
    return this.http.post(`${this.baseUrl}/usuarios/registro-envio`, data);
  }
}
