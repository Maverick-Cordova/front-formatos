
import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { UsuarioServiceService } from '../service/usuario-service.service';

@Component({
  selector: 'app-fromt-configuracion',
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './fromt-configuracion.component.html',
  styleUrl: './fromt-configuracion.component.css'
})

export class FromtConfiguracionComponent {
  formulario: FormGroup;
  mensaje: string = '';
  usuarios: any[] = [];
  plantilla: any[] = [];
  registroForm: FormGroup;
  semestres: any[] = [
    { id: 1, nombre: '2026-1' },
    { id: 2, nombre: '2026-2' }
  ];

  modalAbierto: boolean = false;
  usuarioSeleccionado: any = null;
  modalForm: FormGroup;
  modalMensaje: string = '';

  constructor(private fb: FormBuilder, private http: HttpClient, private usuarioService: UsuarioServiceService) {
    this.formulario = this.fb.group({
      usuario: ['', Validators.required],
      correo: ['', [Validators.required, Validators.email]],
      contraseña: ['', Validators.required],
      nombre: ['', Validators.required],
      apellido: ['', Validators.required],
      rol_id: [1, Validators.required]
    });
    this.registroForm = this.fb.group({
      plantillaId: ['', Validators.required],
      semestreId: ['', Validators.required],
      usuarioId: ['', Validators.required],
      fechaLimite: ['', Validators.required]
    });
    this.modalForm = this.fb.group({
      plantillaId: ['', Validators.required],
      semestreId: ['', Validators.required],
      fechaLimite: ['', Validators.required]
    });
    this.obtenerUsuarios();
  }
  abrirModalAsignar(usuario: any) {
    this.usuarioSeleccionado = usuario;
    this.modalForm.reset();
    this.modalMensaje = '';
    this.modalAbierto = true;
  }

  cerrarModal() {
    this.modalAbierto = false;
    this.usuarioSeleccionado = null;
    this.modalMensaje = '';
  }

  asignarFormatoUsuario() {
    if (this.modalForm.invalid || !this.usuarioSeleccionado) {
      this.modalMensaje = 'Completa todos los campos.';
      return;
    }
    const data = {
      plantillaId: Number(this.modalForm.value.plantillaId),
      semestreId: Number(this.modalForm.value.semestreId),
      usuarioId: Number(this.usuarioSeleccionado.id),
      porcentajeProgreso: 0,
      fechaLimite: this.modalForm.value.fechaLimite
    };
    this.usuarioService.registrarEnvio(data).subscribe({
      next: (resp: any) => {
        this.modalMensaje = resp?.mensaje || 'Formato asignado correctamente.';
        setTimeout(() => this.cerrarModal(), 1200);
      },
      error: err => {
        this.modalMensaje = err.error?.mensaje || 'Error al asignar formato.';
      }
    });
  }

  ngOnInit(): void {
    this.usuarioService.getPlantillas().subscribe(resp => {
      this.plantilla = resp.data || resp;
    });
  }


  registrarUsuario() {
    if (this.formulario.invalid) {
      this.mensaje = 'Formulario inválido';
      return;
    }
    const body = {
      usuario: this.formulario.value.usuario,
      correo: this.formulario.value.correo,
      contraseña: this.formulario.value.contraseña,
      nombre: this.formulario.value.nombre,
      apellido: this.formulario.value.apellido,
      rol_id: Number(this.formulario.value.rol_id)
    };
    //mover esta nota al servicio (se tiene el endpoint temporal en el ts)
    this.http.post('http://localhost:5000/api/usuarios/usuarios', body, {
      headers: { 'Content-Type': 'application/json' }
    })
      .subscribe({
        next: (resp: any) => {
          this.mensaje = resp?.mensaje || 'Usuario registrado correctamente';
          this.obtenerUsuarios();
        },
        error: err => this.mensaje = err.error?.mensaje || 'Error al registrar usuario'
      });
  }

  registrarEnvioFormato() {
    if (this.registroForm.invalid) {
      this.mensaje = 'Completa todos los campos para registrar el formato.';
      return;
    }
    const data = {
      plantillaId: Number(this.registroForm.value.plantillaId),
      semestreId: Number(this.registroForm.value.semestreId),
      usuarioId: Number(this.registroForm.value.usuarioId),
      porcentajeProgreso: 0,
      fechaLimite: this.registroForm.value.fechaLimite
    };
    this.usuarioService.registrarEnvio(data).subscribe({
      next: (resp: any) => {
        this.mensaje = resp?.mensaje || 'Formato asignado correctamente.';
        this.registroForm.reset();
      },
      error: err => {
        this.mensaje = err.error?.mensaje || 'Error al asignar formato.';
      }
    });
  }

  
  obtenerUsuarios() {
        //mover esta nota al servicio (se tiene el endpoint temporal en el ts)

    this.http.get<{ total: any[] }>('http://localhost:5000/api/usuarios/usuarios/total')
      .subscribe({
        next: (resp) => {
          this.usuarios = resp.total || [];
        },
        error: () => {
          this.usuarios = [];
        }
      });
  }

}
