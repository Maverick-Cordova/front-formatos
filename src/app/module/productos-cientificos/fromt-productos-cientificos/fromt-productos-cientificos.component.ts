import { Component } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { FromtProductosCientificosService } from '../service/fromt-productos-cientificos.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-fromt-productos-cientificos',
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './fromt-productos-cientificos.component.html',
  styleUrl: './fromt-productos-cientificos.component.css'
})
export class FromtProductosCientificosComponent {
  formulario!: FormGroup;
  mensaje = '';
  submitting = false;

  porcentaje = Array.from({length: 20}, (_, i) => (i + 1) * 5 );

  horasCapacitacion = [1, 2, 3, 4, 5, 6, 7, 8];

  tiposProducto = [
    { value: 'articulos_regionales', label: 'Artículos Regionales' },
    { value: 'articulos_alto_impacto', label: 'Artículos Alto Impacto' },
    { value: 'articulos_otras_bd', label: 'Artículos Otras Bases' },
    { value: 'ponencias', label: 'Ponencias' },
    { value: 'otros_escritos', label: 'Otros Escritos' }
  ];

  // datos de usuario, periodo y envío
  nombreDocente: string = '';
  apellidoDocente: string = '';
  periodoCodigo: string = '';
  periodoDesde: string = '';
  periodoHasta: string = '';
  id_envio: number = 0;

  constructor(
    private fb: FormBuilder,
    private productosService: FromtProductosCientificosService
  ) {
    
    this.formulario = this.fb.group({
      envio_id: [null],
      tipo_producto: [''],
      detalle_producto: [''],
      fecha_planificada_entrega: [null],
      cantidad_ciclo_vigente: [''],
      porcentaje_avance_ciclo_vigente: [''],
      cantidad_ciclo_anterior: [''],
      porcentaje_avance_ciclo_anterior: [''],
      observaciones: [''],
      link: ['']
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

    this.productosService.obtenerIdUsuarioPorCorreo(usuarioCorreo).subscribe({
      next: (resp) => {
        const lista = resp?.total || [];
        const usuarioEncontrado = lista.find((u: any) => u.correo === usuarioCorreo);
        const idEnvio = usuarioEncontrado ? usuarioEncontrado.id_envio : 0;
        this.id_envio = idEnvio;
        this.formulario = this.fb.group({
          envio_id: [idEnvio, [Validators.required, Validators.min(1)]],
          tipo_producto: ['', Validators.required],
          detalle_producto: [''],
          fecha_planificada_entrega: [null],
          cantidad_ciclo_vigente: [''],
          porcentaje_avance_ciclo_vigente: [''],
          cantidad_ciclo_anterior: [''],
          porcentaje_avance_ciclo_anterior: [''],
          observaciones: [''],
          link: ['']
        });

        
        if (this.id_envio) {
          this.productosService.obtenerNombreDocenteYPeriodoPorEnvio(this.id_envio).subscribe({
            next: (resp) => {
              this.nombreDocente = resp?.nombre || '';
              this.apellidoDocente = resp?.apellido || '';
              this.periodoCodigo = resp?.semestre?.codigo || '';
              this.periodoDesde = resp?.semestre?.fecha_inicio ? resp.semestre.fecha_inicio.substring(0, 10) : '';
              this.periodoHasta = resp?.semestre?.fecha_fin ? resp.semestre.fecha_fin.substring(0, 10) : '';
            },
            error: () => {
              this.nombreDocente = '';
              this.apellidoDocente = '';
              this.periodoCodigo = '';
              this.periodoDesde = '';
              this.periodoHasta = '';
            }
          });
        }
      },
      error: () => {
        this.id_envio = 0;
      }
    });
  }



  enviar() {
    if (this.formulario.invalid) {
      this.formulario.markAllAsTouched();
      alert('Debes completar el formulario correctamente');
      return;
    }
    this.submitting = true;
    this.mensaje = '';
    // Validar y construir el objeto a enviar como json
    const tipoProducto = this.formulario.value.tipo_producto;
    if (!tipoProducto) {
      alert('Selecciona un tipo de producto válido');
      this.submitting = false;
      return;
    }
    const link = this.formulario.value.link;
    if (!link || !/^https?:\/\/.+/.test(link)) {
      alert('El link es requerido y debe ser una URL válida');
      this.submitting = false;
      return;
    }
    const data = {
      envio_id: Number(this.formulario.value.envio_id),
      tipo_producto: tipoProducto,
      detalle_producto: this.formulario.value.detalle_producto,
      fecha_planificada_entrega: this.formulario.value.fecha_planificada_entrega,
      cantidad_ciclo_vigente: Number(this.formulario.value.cantidad_ciclo_vigente),
      porcentaje_avance_ciclo_vigente: Number(this.formulario.value.porcentaje_avance_ciclo_vigente),
      cantidad_ciclo_anterior: Number(this.formulario.value.cantidad_ciclo_anterior),
      porcentaje_avance_ciclo_anterior: Number(this.formulario.value.porcentaje_avance_ciclo_anterior),
      observaciones: this.formulario.value.observaciones,
      link: link
    };
    this.productosService.crearProducto(data).subscribe({
      next: () => {
        this.submitting = false;
        alert('Producto científico registrado');
        this.resetForm();
      },
      error: err => {
        this.submitting = false;
        this.mensaje = err?.error?.mensaje || 'Error al enviar';
      }
    });
  }

  resetForm() {
    this.formulario.reset({
      envio_id: this.id_envio,
      tipo_producto: '',
      detalle_producto: '',
      fecha_planificada_entrega: null,
      cantidad_ciclo_vigente: '',
      porcentaje_avance_ciclo_vigente: '',
      cantidad_ciclo_anterior: '',
      porcentaje_avance_ciclo_anterior: '',
      observaciones: '',
      link: ''
    });
    this.mensaje = '';
  }

}