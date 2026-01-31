import { Injectable } from "@angular/core";
import { DocenteResumen, DocumentoMock } from "../dashboar";

@Injectable({
  providedIn: 'root'
})
export class MockDataService {
//son datos quemados, ya no sirve esta nota borrar en el futuro (NO OLVIDAR)
  private documentos: DocumentoMock[] = [
    { id: 1, envio_id: 6, titulo: 'Artículo: Metodologías X', tipo: 'articulos_alto_impacto', porcentaje: 75, fecha_limite: '2026-03-30', firmado: false, subido_por: 'Dr. Pérez' },
    { id: 2, envio_id: 6, titulo: 'Ponencia: Congreso Y', tipo: 'ponencias', porcentaje: 100, fecha_limite: '2025-11-12', firmado: true, subido_por: 'Dr. Pérez' },
    { id: 3, envio_id: 7, titulo: 'Artículo: Ciencia Z', tipo: 'articulos_regionales', porcentaje: 40, fecha_limite: '2026-04-15', firmado: false, subido_por: 'Dra. Gómez' },
    { id: 4, envio_id: 8, titulo: 'Otro escrito: Informe', tipo: 'otros_escritos', porcentaje: 10, fecha_limite: '2026-02-20', firmado: false, subido_por: 'Dr. López' }
  ];

  private docentes: DocenteResumen[] = [
    { id: 6, nombre: 'Carlos Pérez', correo: 'c.perez@ug.edu.ec', formatos_pendientes: 2, formatos_finalizados: 3, tiempo_restante_dias: 12, porcentaje_general: 62 },
    { id: 7, nombre: 'María Gómez', correo: 'm.gomez@ug.edu.ec', formatos_pendientes: 1, formatos_finalizados: 1, tiempo_restante_dias: 40, porcentaje_general: 40 },
    { id: 8, nombre: 'Jorge López', correo: 'j.lopez@ug.edu.ec', formatos_pendientes: 3, formatos_finalizados: 0, tiempo_restante_dias: 5, porcentaje_general: 10 }
  ];

  getDocumentos(): DocumentoMock[] {
    return JSON.parse(JSON.stringify(this.documentos));
  }

  getDocentes(): DocenteResumen[] {
    return JSON.parse(JSON.stringify(this.docentes));
  }

  getDashboardDocente(envioId: number) {
    const docs = this.documentos.filter(d => d.envio_id === envioId);
    const pendientes = docs.filter(d => !d.firmado).length;
    const firmado = docs.filter(d => d.firmado).length;
    const porcentajePromedio = docs.length ? Math.round(docs.reduce((s, x) => s + x.porcentaje, 0) / docs.length) : 0;
    const tiempoMin = docs.length ? Math.min(...docs.map(d => {
      const diff = Math.ceil((new Date(d.fecha_limite).getTime() - Date.now()) / (1000*60*60*24));
      return diff;
    })) : 0;

    return {
      envioId,
      documentos: docs,
      pendientes,
      firmados: firmado,
      porcentajePromedio,
      tiempoMin
    };
  }
}