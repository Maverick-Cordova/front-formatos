import * as XLSX from 'xlsx';

export function exportUsuariosToExcel(data: any[], fileName: string = 'usuarios_dashboard.xlsx') {
  // le da los datos para el excel esto se cambia al futuro es una mejora no olvidar
  const worksheetData = data.map(usuario => ({
    Nombre: usuario.nombre,
    Apellido: usuario.apellido,
    Correo: usuario.correo,
    Plantilla: usuario.nombre_plantilla,
    'Productos pendientes': usuario.pendientes_productos,
    'Productos con evidencia': usuario.productos_con_evidencia,
    'Productos firmados': usuario.productos_firmados,
    'Capacitaciones pendientes': usuario.pendientes_capacitaciones,
    'Capacitaciones con evidencia': usuario.capacitaciones_con_evidencia,
    'Capacitaciones firmadas': usuario.capacitaciones_firmadas,
    'Progreso productos (%)': usuario.porcentaje_productos,
    'Progreso capacitaciones (%)': usuario.porcentaje_capacitaciones,
    'Progreso general (%)': usuario.porcentaje_progreso,
    'Estado envío': usuario.estado_envio,
    'Fecha límite': usuario.fecha_limite,
  }));

  const worksheet = XLSX.utils.json_to_sheet(worksheetData);
  const workbook = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(workbook, worksheet, 'Usuarios');
  XLSX.writeFile(workbook, fileName);
}
