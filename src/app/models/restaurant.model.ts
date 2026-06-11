export interface Resena {
  id: number;
  usuario: string;
  comentario: string;
  calificacion: number;
  fecha: string;
}

export interface Restaurante {
  id: number;
  nombre: string;
  tipo: string;
  precio: '$' | '$$' | '$$$';
  distancia: string;
  horario: string;
  descripcion: string;
  imagen: string;
  lat: number;
  lng: number;
  resenas: Resena[];
}
