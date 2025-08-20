// src/types/index.ts
export interface DeteccionResultado {
  success: boolean;
  tipo_hueso: string;
  nombre_hueso: string;
  confianza: number;
  imagen_url: string;
  mensaje: string;
}

export interface TestResult {
  status: string;
  mensaje: string;
  url_usada?: string;
  error?: string;
}