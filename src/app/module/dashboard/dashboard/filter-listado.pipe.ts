import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'filterListado',
  standalone: true
})
//borra en el futuro
export class FilterListadoPipe implements PipeTransform {
  transform(items: any[], filtro: string): any[] {
    if (!items) return [];
    if (!filtro || !filtro.trim()) return items;
    const f = filtro.trim().toLowerCase();
    return items.filter(item =>
      (item.nombre && item.nombre.toLowerCase().includes(f)) ||
      (item.correo && item.correo.toLowerCase().includes(f)) ||
      (item.tipo && item.tipo.toLowerCase().includes(f)) ||
      (item.estado_envio && item.estado_envio.toLowerCase().includes(f)) ||
      (item.nombre_plantilla && item.nombre_plantilla.toLowerCase().includes(f))
    );
  }
}
