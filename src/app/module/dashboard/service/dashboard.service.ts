
import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class DashboardService {
  private baseUrl = 'http://localhost:5000/api/';

  constructor(private http: HttpClient) {}

  getResumenGeneral(): Observable<any[]> {
    return this.http.get<any[]>(`${this.baseUrl}dashboard/resumen-general`);
  }


  descargarFormulario(envioId: number): Observable<Blob> {
    const url = `${this.baseUrl}documento/envios/${envioId}/descargar-formulario`;
    return this.http.get(url, { responseType: 'blob' });
  }

subirFirmado(envioId: number, file: File): Observable<any> {
  const url = `${this.baseUrl}documento/subir-firmado`;
  const token = localStorage.getItem('token') || '';
  const usuario = JSON.parse(localStorage.getItem('usuario') || '{}');

  const headers = new HttpHeaders({
    Authorization: token ? `Bearer ${token}` : ''
  });

  const fd = new FormData();
  fd.append('envio_id', String(envioId));
  fd.append('subido_por', String(usuario.id));
  fd.append('tipo_documento', 'documento_firmado');
  fd.append('archivo', file, file.name);

  return this.http.post(url, fd, { headers });
}

enviarAFirma(envioId: number, destinatarios: { destinatarioId?: number | null, destinatarioRol?: string | null }[], formato?: number) {
  // Ahora se envía un array de destinatarios
  return this.http.put(
    `${this.baseUrl}documento/envios/${envioId}/enviar-firma`,
    { destinatarios }
  );
}
  descargarFormularioCapacitacion(envioId: number): Observable<Blob> {
    const url = `${this.baseUrl}documento/envios/${envioId}/descargar-formulario3`;
    return this.http.get(url, { responseType: 'blob' });
  }
}
