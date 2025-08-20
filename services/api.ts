// src/services/api.ts
import type { DeteccionResultado, TestResult } from '../types';

const API_BASE_URL = 'http://127.0.0.1:8000';

class ApiService {
  
  async testConnection(): Promise<TestResult> {
    try {
      const response = await fetch(`${API_BASE_URL}/api/test-roboflow`);
      
      if (!response.ok) {
        throw new Error(`HTTP ${response.status}: ${response.statusText}`);
      }
      
      const data = await response.json();
      return data;
    } catch (error) {
      console.error('Error en test de conexión:', error);
      throw new Error(`Error de conexión: ${error instanceof Error ? error.message : 'Error desconocido'}`);
    }
  }

  async detectarHueso(file: File, pacienteId: string = 'test'): Promise<DeteccionResultado> {
    try {
      const formData = new FormData();
      formData.append('file', file);
      formData.append('paciente_id', pacienteId);

      const response = await fetch(`${API_BASE_URL}/api/detectar-hueso`, {
        method: 'POST',
        body: formData,
      });

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}: ${response.statusText}`);
      }

      const data = await response.json();
      return data;
    } catch (error) {
      console.error('Error en detección:', error);
      throw new Error(`Error en detección: ${error instanceof Error ? error.message : 'Error desconocido'}`);
    }
  }

  async testBackend(): Promise<any> {
    try {
      const response = await fetch(`${API_BASE_URL}/`);
      
      if (!response.ok) {
        throw new Error(`HTTP ${response.status}: ${response.statusText}`);
      }
      
      return await response.json();
    } catch (error) {
      console.error('Error probando backend:', error);
      throw error;
    }
  }
}

export const apiService = new ApiService();