import { Injectable } from '@angular/core';

export interface DocumentoMock {
  id: number;
  envio_id: number;
  titulo: string;
  tipo: string;
  porcentaje: number; 
  fecha_limite: string;
  firmado: boolean;
  subido_por: string;
}

export interface DocenteResumen {
  id: number;
  nombre: string;
  correo: string;
  formatos_pendientes: number;
  formatos_finalizados: number;
  tiempo_restante_dias: number;
  porcentaje_general: number;
}

