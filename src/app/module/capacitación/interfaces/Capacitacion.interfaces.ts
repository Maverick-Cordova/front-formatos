export interface Capacitacion {
    envio_id: number;
    tipo_capacitacion: string;
    opcion_capacitacion: 'certificado_vicerrectorado' | 'otro' | string;
    porcentaje_certificado: number;
    detalle_otros: string;
    observaciones: string;
}