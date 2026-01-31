
import { Injectable } from '@angular/core';
import { environment } from '../../../../env/environment';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { ProductoCientifico } from '../interfaces/Producto-cientificos.interfaces';

@Injectable({
  providedIn: 'root'
})
export class FromtProductosCientificosService {

 private apiUrl = environment.apiUrl + '/formato2';

  constructor(private http: HttpClient) {}

  crearProducto(data: ProductoCientifico, archivo?: File): Observable<any> {
    if (archivo) {
      const formData = new FormData();
      Object.entries(data).forEach(([key, value]) => {
        if (value !== null && value !== undefined) {
          formData.append(key, value.toString());
        }
      });
      formData.append('archivo', archivo);
      return this.http.post(`${this.apiUrl}`, formData);
    } else {
      return this.http.post(`${this.apiUrl}`, data);
    }
  }

  listarPorEnvio(envioId: number): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/envio/${envioId}`);
  }

  obtenerNombreDocenteYPeriodoPorEnvio(envioId: number): Observable<any> {
    return this.http.get(`${environment.apiUrl}/formato3/envio/${envioId}/docente`);
  }
      obtenerEnvioPorUsuarioId(usuarioId: number): Observable<any> {
    return this.http.get<any>(`${environment.apiUrl}/formato3/usuario/${usuarioId}/docente`);
  }

      obtenerIdUsuarioPorCorreo(correo: string) {
    return this.http.get<any>(`${environment.apiUrl}/usuarios/usuarios/formatos`);
  }

    obtenerNombreDocenteYPeriodoPorUsuario(usuarioId: number): Observable<any> {
    return this.http.get(`${environment.apiUrl}/formato3/usuario/${usuarioId}/docente`);
  }

    crearProductoFormData(formData: FormData): Observable<any> {
    return this.http.post(`${this.apiUrl}`, formData);
  }

}