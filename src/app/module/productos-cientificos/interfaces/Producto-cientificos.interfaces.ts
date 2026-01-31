export interface ProductoCientifico {
  envio_id: number;
  tipo_producto:
    | 'articulos_regionales'
    | 'articulos_alto_impacto'
    | 'articulos_otras_bd'
    | 'ponencias'
    | 'otros_escritos';

  detalle_producto?: string;

  cantidad_ciclo_vigente?: number;
  porcentaje_avance_ciclo_vigente?: number;

  cantidad_ciclo_anterior?: number;
  porcentaje_avance_ciclo_anterior?: number;

  fecha_planificada_entrega?: string;
  tiempo_estimado_dias?: number;
  observaciones?: string;

  link?: string;
}
