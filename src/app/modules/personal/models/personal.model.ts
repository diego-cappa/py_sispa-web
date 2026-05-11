// Personal Model (estructura de datos del trabajador)
// Este modelo representa la entidad principal del sistema.
// Será utilizado para mantenimiento, asistencia, papeletas y licencias.

export interface Personal {

  // Identificador único (Primary Key - clave primaria)
  id: number;

  // Datos personales básicos
  documento: string;
  nombres: string;
  apellidos: string; // 🔥 AGREGAR ESTO
  direccion: string;
  email: string;
  fechaNacimiento: string;
  celular: string;

  // Datos organizacionales
  area: string;
  sede: string;

  // Datos contractuales
  tipoPersonal?: string; // Nombrado, CAS, Contratado
  modalidadContrato?: string; // Tiempo completo, parcial, etc.
  fechaIngreso?: string;
  fechaFinContrato?: string;

  // Estado del registro
  estado: boolean; // true = activo, false = inactivo (Logical Delete)

  // Soporte futuro
  fotografiaUrl?: string; // Ruta de imagen (frontend temporal)
}
