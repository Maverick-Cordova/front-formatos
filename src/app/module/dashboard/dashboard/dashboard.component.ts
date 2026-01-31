
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { exportUsuariosToExcel } from './excel-export.util';
import { DashboardService } from '../service/dashboard.service';
import { FilterListadoPipe } from './filter-listado.pipe';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, FormsModule, FilterListadoPipe],
  templateUrl: './dashboard.component.html'
})
export class DashboardComponent implements OnInit {

  firmarComoGestora(envioId: number, formato: 2 | 3) {
    const item = this.resumenGeneral.find(e => e.envio_id === envioId);
    if (!item) return;
    const prop = formato === 2 ? 'firmadoFormato2' : 'firmadoFormato3';
    item[prop] = 'Gestora_transferencia'; 
    setTimeout(() => {
      item.firmadoDecano = false;
    }, 1000);
  }

  descargarParaDecano(envioId: number) {
    alert('Descargar documento firmado para Decano: ' + envioId);
  }

  subirFirmadoDecano(event: any, envioId: number) {
    const file: File = event.target.files?.[0];
    if (!file) return;
    if (file.type !== 'application/pdf') {
      alert('Solo se permiten archivos PDF');
      return;
    }
    const item = this.resumenGeneral.find(e => e.envio_id === envioId);
    if (!item) return;
    item.firmadoDecano = true;
    alert('Documento firmado por Decano subido correctamente.');
  }

  enviarADocenteFinal(envioId: number) {
    const item = this.resumenGeneral.find(e => e.envio_id === envioId);
    if (!item) return;
    item.enviadoDocente = true;
    alert('Documento enviado al docente correctamente.');
  }
  enviarAGestoraTransferencia(envioId: number) {
    alert('Envío enviado a Gestora_transferencia correctamente: ' + envioId);
  }
  
  rol: 'Docente' | 'Gestora' | 'Investigador' | 'Gestora_transferencia' | 'Decano' = 'Gestora';

  readonly rolesValidos = ['Docente', 'Gestora', 'Investigador', 'Gestora_transferencia', 'Decano'];
  resumenGeneral: any[] = [];
  enviosParaFirmar: any[] = [];
  totalPendientesProductos = 0;
  totalProductosConEvidencia = 0;
  totalProductosFirmados = 0;
  totalPendientesCapacitaciones = 0;
  totalCapacitacionesConEvidencia = 0;
  totalCapacitacionesFirmadas = 0;
  promedioProgreso = 0;
  loading = true;
  errorMsg = '';
  usuarioId: number | null = null;
  filtroListado: string = '';

  paginaActual: number = 1;
  tamanoPagina: number = 6;
  get totalPaginas(): number {
    const filtrados = this.getFiltrados();
    return Math.max(1, Math.ceil(filtrados.length / this.tamanoPagina));
  }

  getFiltrados(): any[] {
    if (!this.filtroListado || !this.filtroListado.trim()) return this.resumenGeneral;
    const f = this.filtroListado.trim().toLowerCase();
    return this.resumenGeneral.filter(item =>
      (item.nombre && item.nombre.toLowerCase().includes(f)) ||
      (item.correo && item.correo.toLowerCase().includes(f)) ||
      (item.tipo && item.tipo.toLowerCase().includes(f)) ||
      (item.estado_envio && item.estado_envio.toLowerCase().includes(f)) ||
      (item.nombre_plantilla && item.nombre_plantilla.toLowerCase().includes(f))
    );
  }

  getPaginaActual(): any[] {
    const filtrados = this.getFiltrados();
    const start = (this.paginaActual - 1) * this.tamanoPagina;
    return filtrados.slice(start, start + this.tamanoPagina);
  }

  cambiarPagina(nueva: number) {
    if (nueva < 1 || nueva > this.totalPaginas) return;
    this.paginaActual = nueva;
  }

  onFiltroListadoChange() {
    this.paginaActual = 1;
  }

  getEnviosParaFirmarUsuario() {
    if (!this.resumenGeneral || (!this.rol && !this.usuarioId)) return [];
    return this.resumenGeneral.filter(item => {
      if (!item.firmantesPendientes || !Array.isArray(item.firmantesPendientes)) return false;

      return item.firmantesPendientes.some((f: any) =>
        (f.destinatario_firma_rol === this.rol) ||
        (this.usuarioId && f.destinatario_firma_id === this.usuarioId)
      );
    });
  }

  constructor(private http: HttpClient, private dashboardService: DashboardService) {}

  ngOnInit(): void {

    const usuario = JSON.parse(localStorage.getItem('usuario') || '{}');
    if (usuario && usuario.rol) {

      const rolUsuario = (usuario.rol as string).trim();

      const rolValido = this.rolesValidos.find(r => r.toLowerCase() === rolUsuario.toLowerCase());
      if (rolValido) {
        this.rol = rolValido as any;
      }
      this.usuarioId = usuario.id || usuario.usuario_id || null;
    }
    this.cargarDashboard();
  }

  cargarDashboard(): void {
    this.loading = true;
        //mover esta nota al servicio (se tiene el endpoint temporal en el ts)

    this.http.get<any[]>('http://localhost:5000/api/dashboard/resumen-general')
      .subscribe({
        next: async (data) => {
          let items = (this.rol === 'Docente' && this.usuarioId)
            ? data.filter(e => e.usuario_id == this.usuarioId)
            : data;

          // Para cada envío, cargar firmantes pendientes hay que reviar ya que hay neuvos roles
          const token = localStorage.getItem('token');
          const headers = token ? new HttpHeaders({ 'Authorization': 'Bearer ' + token }) : undefined;
          const promises = items.map(async (item: any) => {
            try {
                  //mover esta nota al servicio (se tiene el endpoint temporal en el ts)

              const resp: any = await this.http.get<any>(`http://localhost:5000/api/documento/envios/${item.envio_id}/firmantes-pendientes`, { headers }).toPromise();
              item.firmantesPendientes = resp.pendientes || [];
            } catch (e) {
              item.firmantesPendientes = [];
            }
            return item;
          });
          this.resumenGeneral = await Promise.all(promises);
          this.filtrarEnviosParaFirmar();
          this.calcularTotales();
          this.loading = false;
        },
        error: () => {
          this.errorMsg = 'Error al cargar el resumen general';
          this.loading = false;
        }
      });
  }

  filtrarEnviosParaFirmar(): void {
    if (this.rol === 'Investigador' || this.rol === 'Gestora_transferencia') {
      this.enviosParaFirmar = this.getEnviosParaFirmarUsuario();
    } else {
      this.enviosParaFirmar = [];
    }
  }

  calcularTotales(): void {
    this.totalPendientesProductos = this.resumenGeneral.reduce((acc, i) => acc + (+i.pendientes_productos || 0), 0);
    this.totalProductosConEvidencia = this.resumenGeneral.reduce((acc, i) => acc + (+i.productos_con_evidencia || 0), 0);
    this.totalProductosFirmados = this.resumenGeneral.reduce((acc, i) => acc + (+i.productos_firmados || 0), 0);
    this.totalPendientesCapacitaciones = this.resumenGeneral.reduce((acc, i) => acc + (+i.pendientes_capacitaciones || 0), 0);
    this.totalCapacitacionesConEvidencia = this.resumenGeneral.reduce((acc, i) => acc + (+i.capacitaciones_con_evidencia || 0), 0);
    this.totalCapacitacionesFirmadas = this.resumenGeneral.reduce((acc, i) => acc + (+i.capacitaciones_firmadas || 0), 0);
    const totalProgreso = this.resumenGeneral.reduce((acc, i) => acc + (+i.porcentaje_progreso || 0), 0);
    this.promedioProgreso = this.resumenGeneral.length ? Math.round(totalProgreso / this.resumenGeneral.length) : 0;
  }

  cambiarRol(): void {
    this.rol = this.rol === 'Investigador' ? 'Gestora' : 'Investigador';
  }

  descargarExcel(): void {
    exportUsuariosToExcel(this.resumenGeneral);
  }

      enviarArchivoFirmado(envioId: number) {
      alert('Archivo firmado enviado para el envío ' + envioId);
    }


  onDescargarFormulario(envioId: number) {
  this.dashboardService.descargarFormulario(envioId).subscribe({
    next: (blob) => {
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `formulario_envio_${envioId}.pdf`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      window.URL.revokeObjectURL(url);

      alert('Formulario descargado. Firme el pdf y vuelva a subirlo con "Subir firmado".');
    },
    error: (err) => {
      console.error('Error descargar PDF', err);
      alert('Error al descargar el formulario.');
    }
  });
}

onSubirFirmado(event: any, envioId: number) {
  const file: File = event.target.files?.[0];
  if (!file) return;
  if (file.type !== 'application/pdf') {
    alert('Solo se permiten archivos PDF');
    return;
  }

  // es para confiramar el envio de pdf (poner una validacion no olvidar)
  if (!confirm('¿Estás seguro de subir este PDF firmado para el envío ' + envioId + '?')) {
    event.target.value = '';
    return;
  }

  this.loading = true;

  this.dashboardService.subirFirmado(envioId, file).subscribe({
    next: (resp) => {
      this.loading = false;
      alert('Documento firmado subido correctamente');

      this.cargarDashboard();
      event.target.value = '';
    },
    error: (err) => {
      this.loading = false;
      console.error('Error subir firmado', err);
      const msg = err?.error?.mensaje || 'Error al subir el documento firmado';
      alert(msg);
      event.target.value = '';
    }
  });
}

enviarAFirma(envioId: number, destinatarioRol: string, formato: number, destinatarioId?: number | null) {

  const rolValido = this.rolesValidos.find(r => r.toLowerCase() === destinatarioRol.toLowerCase()) || destinatarioRol;
  const destinatarios = [
    {
      destinatarioId: destinatarioId ?? null,
      destinatarioRol: rolValido ?? null
    }
  ];
  this.dashboardService.enviarAFirma(envioId, destinatarios, formato).subscribe({
    next: (resp) => {
      alert('Envío enviado a firma correctamente');
      this.cargarDashboard();
    },
    error: (err) => {
      alert('Error al enviar a firma');
      console.error(err);
    }
  });
}


  devolviendoId: number | null = null;
  observacionDevolucion: string = '';
  devolverAFormatoDocente(envioId: number) {
    if (!this.observacionDevolucion.trim()) {
      alert('Debe ingresar una observación para la devolución.');
      return;
    }
    this.loading = true;
        //mover esta nota al servicio (se tiene el endpoint temporal en el ts)

    this.http.put(`http://localhost:5000/api/documento/envios/${envioId}/devolver`, {
      observacion: this.observacionDevolucion
    }).subscribe({
      next: () => {
        this.loading = false;
        alert('Formato devuelto al docente correctamente.');
        this.observacionDevolucion = '';
        this.devolviendoId = null;
        this.cargarDashboard();
      },
      error: (err) => {
        this.loading = false;
        alert('Error al devolver el formato.');
        console.error(err);
      }
    });
  }

    onDescargarFormularioCapacitacion(envioId: number) {
    this.dashboardService.descargarFormularioCapacitacion(envioId).subscribe({
      next: (blob) => {
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `formulario_capacitacion_${envioId}.pdf`;
        document.body.appendChild(a);
        a.click();
        a.remove();
        window.URL.revokeObjectURL(url);
        alert('Formulario de capacitación descargado. Firme el PDF y vuelva a subirlo.');
      },
      error: (err) => {
        console.error('Error descargar PDF capacitación', err);
        alert('Error al descargar el formulario de capacitación.');
      }
    });
  }
}


