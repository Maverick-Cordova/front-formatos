import { Component } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Capacitacion } from '../interfaces/Capacitacion.interfaces';
import { FormtCapacitacionServiceService } from '../service/formt-capacitacion-service.service';
import { ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-formt-capacitacion',
  imports: [ReactiveFormsModule, CommonModule ],
  templateUrl: './formt-capacitacion.component.html',
  styleUrl: './formt-capacitacion.component.css'
})
export class FormtCapacitacionComponent {
   form!: FormGroup;

tipos = [
  { value: 'formacion_academica', label: 'Formación académica' },
  { value: 'profesionalizante', label: 'Cursos de Capacitación profesionalizante' },
  { value: 'investigacion', label: 'Curso en el área de investigación' },
  { value: 'instituciones_nacionales_internacionales', label: 'Instituciones nacionales / internacionales' },
  { value: 'otros', label: 'Otros (especifique)' }
];

  horasCapacitacion = [1, 2, 3, 4, 5, 6, 7, 8];

  opciones = [
    { value: 'inscrito_cursando', label: 'Inscrito/cursando (notificación vía correo)' },
    { value: 'certificado_vicerrectorado', label: 'Certificado Emitido por el Vicerrectorado Académico' },
    { value: 'certificado_nacional_internacional  ', label: 'Certificado emitido por Universidad Nacional/Internacional' }
  ];


  submitting = false;
  serverError = '';
  id_envio: number = 0;
  nombreDocente: string = '';
  apellidoDocente: string = '';
  periodoCodigo: string = '';
  periodoDesde: string = '';
  periodoHasta: string = '';

  constructor(private fb: FormBuilder, private svc: FormtCapacitacionServiceService) {
    
    this.form = this.fb.group({
      envio_id: [null],
      tipo_capacitacion: [''],
      opcion_capacitacion: [''],
      detalle_otros: [''],
      observaciones: [''],
      enlace_onedrive: ['', [
        Validators.required,
        Validators.pattern(/^https?:\/\/(?:[\w-]+\.)*onedrive\.live\.com\/.+/)
      ]]
      ,
      horas_capacitacion: ['2', Validators.required],
      tipo_profesor: ['', Validators.required]
    });
  }

  ngOnInit() {
    
    const usuarioStr = localStorage.getItem('usuario');
    let usuarioCorreo = '';
    if (usuarioStr) {
      try {
        const usuario = JSON.parse(usuarioStr);
        usuarioCorreo = usuario.correo;
      } catch (e) {
        usuarioCorreo = '';
      }
    }

    
    this.svc.obtenerIdUsuarioPorCorreo(usuarioCorreo).subscribe({
      next: (resp) => {
        console.log('Respuesta obtenerIdUsuarioPorCorreo:', resp);
        const lista = resp?.total || [];
        const usuarioEncontrado = lista.find((u: any) => u.correo === usuarioCorreo);
        const idEnvio = usuarioEncontrado ? usuarioEncontrado.id_envio : 0;
        this.id_envio = idEnvio;
        this.form = this.fb.group({
          envio_id: [idEnvio, [Validators.required, Validators.min(1)]],
          tipo_capacitacion: ['', Validators.required],
          opcion_capacitacion: ['', Validators.required],
          // porcentaje_certificado: [
          //   null,
          //   [Validators.min(0), Validators.max(100)]
          // ],      
          detalle_otros: [''],
          observaciones: [''],
          enlace_onedrive: ['', [
            Validators.required,
            Validators.pattern(/^https?:\/\/(?:[\w-]+\.)?(onedrive\.live\.com|onedrive\.com|drive\.google\.com|docs\.google\.com)\/.+/i)
          ]]
        });

       
        if (this.id_envio) {
          this.svc.obtenerNombreDocentePorEnvio(this.id_envio).subscribe({
            next: (resp) => {
              console.log('Respuesta obtenerNombreDocentePorEnvio:', resp);
              this.nombreDocente = resp?.nombre || '';
              this.apellidoDocente = resp?.apellido || '';
              this.periodoCodigo = resp?.semestre?.codigo || '';
              this.periodoDesde = resp?.semestre?.fecha_inicio ? resp.semestre.fecha_inicio.substring(0, 10) : '';
              this.periodoHasta = resp?.semestre?.fecha_fin ? resp.semestre.fecha_fin.substring(0, 10) : '';
            },
            error: (err) => {
              console.error('Error obtenerNombreDocentePorEnvio:', err);
              this.nombreDocente = '';
              this.apellidoDocente = '';
              this.periodoCodigo = '';
              this.periodoDesde = '';
              this.periodoHasta = '';
            }
          });
        }

        this.form.get('tipo_capacitacion')!.valueChanges.subscribe(val => {
          const ctrl = this.form.get('detalle_otros')!;
          if (val === 'Otros(especifique):') {
            ctrl.setValidators([Validators.required, Validators.maxLength(300)]);
          } else {
            ctrl.clearValidators();
          }
          ctrl.updateValueAndValidity();
        });
      },
      error: (err) => {
        console.error('Error obtenerIdUsuarioPorCorreo:', err);
        this.id_envio = 0;
      }
    });
  }

  get f() { return this.form.controls; }



onSubmit() {
  if (this.form.invalid) {
    this.form.markAllAsTouched();
    if (this.form.get('enlace_onedrive')?.errors?.['pattern']) {
      alert('El enlace ingresado no es válido o no corresponde a OneDrive.');
    } else {
      alert('Debes completar el formulario y pegar el enlace de OneDrive');
    }
    return;
  }

  this.submitting = true;
  this.serverError = '';

  const formData: any = {
    envio_id: this.form.value.envio_id,
    tipo_capacitacion: this.form.value.tipo_capacitacion,
    opcion_capacitacion: this.form.value.opcion_capacitacion,
    detalle_otros: this.form.value.detalle_otros,
    observaciones: this.form.value.observaciones,
    link: this.form.value.enlace_onedrive
  };

  this.svc.registrar(formData).subscribe({
    next: () => {
      this.submitting = false;
      alert('Registro enviado correctamente');
      this.resetForm();
    },
    error: err => {
      this.submitting = false;
      this.serverError = err?.error?.mensaje || 'Error al enviar';
    }
  });
}


  resetForm() {
    this.form.reset({
      envio_id: 4,
      tipo_capacitacion: '',
      opcion_capacitacion: '',
      // porcentaje_certificado: null,
      detalle_otros: '',
      observaciones: '',
    
    });
  }


// Eliminada la lógica de archivo, ahora solo se usa enlace de OneDrive
  // Descargar formato PDF de capacitación
  // no olvidar que en la casilla de capacitacio hay que poner una para los link ya que cuando se sube de neuvo el archivo borra los link y pone el archivo subido eso se debe arreglar, moviendo ese link en una casilla nueva
  descargarFormatoCapacitacion() {
    if (!this.id_envio) {
      alert('Primero debes guardar el formulario para generar el formato.');
      return;
    }
    this.svc.descargarFormatoCapacitacion(this.id_envio).subscribe({
      next: (blob) => {
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `formato_capacitacion_${this.id_envio}.pdf`;
        document.body.appendChild(a);
        a.click();
        a.remove();
        window.URL.revokeObjectURL(url);
        alert('Formato descargado. Firme el PDF y vuelva a subirlo.');
      },
      error: (err) => {
        console.error('Error al descargar formato', err);
        alert('Error al descargar el formato.');
      }
    });
  }

  // se sube el pdf firmado
  onSubirFirmado(event: any) {
    const file: File = event.target.files?.[0];
    if (!file) return;
    if (file.type !== 'application/pdf') {
      alert('Solo se permiten archivos PDF');
      return;
    }
    if (!this.id_envio) {
      alert('No se encontró el ID de envío.');
      return;
    }
    if (!confirm('¿Estás seguro de subir este PDF firmado para el envío ' + this.id_envio + '?')) {
      event.target.value = '';
      return;
    }
    this.submitting = true;
    this.svc.subirFirmadoCapacitacion(this.id_envio, file).subscribe({
      next: (resp) => {
        this.submitting = false;
        alert('PDF firmado subido correctamente.');
      },
      error: (err) => {
        this.submitting = false;
        alert('Error al subir el PDF firmado.');
      }
    });
  }
}
