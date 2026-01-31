

import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Capacitacion } from '../interfaces/Capacitacion.interfaces';
import { environment } from '../../../../env/environment';
import { DataResponse } from '../../../core/models/data-response.model';

@Injectable({
  providedIn: 'root'
})
export class FormtCapacitacionServiceService {

  private baseUrl = environment.apiUrl;
  
  constructor(private http: HttpClient) {}

  registrar(cap: any): Observable<any> {
    console.log('[POST] /formato3', cap);
    return this.http.post(this.baseUrl + '/formato3', cap);
  }

  obtenerNombreDocentePorEnvio(envioId: number): Observable<any> {
    console.log('[GET] /formato3/envio/' + envioId + '/docente');
    return this.http.get(`${this.baseUrl}/formato3/envio/${envioId}/docente`);
  }

  obtenerIdUsuarioPorCorreo(correo: string) {
    console.log('[GET] /usuarios/usuarios/total para correo:', correo);
    return this.http.get<any>(`${this.baseUrl}/usuarios/usuarios/formatos`);
  }

  obtenerEnvioPorUsuarioId(usuarioId: number): Observable<DataResponse<any>> {
    console.log('[GET] /formato3/usuario/' + usuarioId + '/docente');
    return this.http.get<any>(`${this.baseUrl}/formato3/usuario/${usuarioId}/docente`);
  }

    // Descargar formato pdf de capacitación (igual que dashboard)
    descargarFormatoCapacitacion(envioId: number): Observable<Blob> {
      const url = `${this.baseUrl}/documento/envios/${envioId}/descargar-formulario3`;
      return this.http.get(url, { responseType: 'blob' });
    }

    // Subir pdf firmado de capacitación (igual que dashboard)
    subirFirmadoCapacitacion(envioId: number, file: File): Observable<any> {
      const url = `${this.baseUrl}/documento/subir-firmado`;
      const token = localStorage.getItem('token') || '';
      const usuario = JSON.parse(localStorage.getItem('usuario') || '{}');
      const headers = new HttpHeaders({
        Authorization: token ? `Bearer ${token}` : ''
      });
      const formData = new FormData();
      formData.append('archivo', file);
      formData.append('envio_id', envioId.toString());
      formData.append('usuario_id', usuario.id || usuario.usuario_id || '');
      formData.append('subido_por', usuario.id || usuario.usuario_id || '');
      return this.http.post(url, formData, { headers });
    }

  descargarFormulario(envioId: number): Observable<Blob> {
    const url = `${this.baseUrl}/documento/envios/${envioId}/descargar-formulario3`;
    // responseType: blob para recibir pdf no olvidar
    return this.http.get(url, { responseType: 'blob' });
  }

  subirFirmado(envioId: number, file: File): Observable<any> {
    const url = `${this.baseUrl}/documento/subir-firmado`;
    const token = localStorage.getItem('token') || '';
    const usuario = JSON.parse(localStorage.getItem('usuario') || '{}');
    const headers = new HttpHeaders({
      Authorization: token ? `Bearer ${token}` : ''
    });
    const formData = new FormData();
    formData.append('archivo', file);
    formData.append('envio_id', envioId.toString());
    formData.append('usuario_id', usuario.id || usuario.usuario_id || '');
    formData.append('subido_por', usuario.id || usuario.usuario_id || '');
    return this.http.post(url, formData, { headers });
  }
}
