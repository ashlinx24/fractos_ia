// src/App.tsx
import React, { useState } from 'react';
import MainLayout from './components/Layout/MainLayout';
import ImagePanel from './components/ImagePanel/ImagePanel';
import ResultsPanel from './components/ResultsPanel/resultsPanel';
import { apiService } from '../services/api';
import type { DeteccionResultado } from '../types';
import type { BoundingBox } from './components/ImagePanel/ImageBoxes';

function App() {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [isAnalyzed, setIsAnalyzed] = useState(false);
  const [results, setResults] = useState<DeteccionResultado | null>(null);
  const [boundingBoxes, setBoundingBoxes] = useState<BoundingBox[]>([]);

  const handleImageSelect = (file: File) => {
    setSelectedFile(file);
    setResults(null);
    setBoundingBoxes([]);
    setIsAnalyzed(false); // Reset analysis state
  };

  const handleAnalyze = async () => {
    if (!selectedFile) return;

    setIsAnalyzing(true);
    setResults(null);
    setBoundingBoxes([]);

    try {
      const result = await apiService.detectarHueso(selectedFile, 'paciente-001');
      setResults(result);
      
      // Procesar bounding boxes del resultado
      if (result.success && result.resultado_workflow) {
        console.log('Resultado completo del workflow:', JSON.stringify(result.resultado_workflow, null, 2));
        const boxes = extractBoundingBoxes(result.resultado_workflow);
        setBoundingBoxes(boxes);
      }
      
      setIsAnalyzed(true); // Marcar como analizado
    } catch (error) {
      console.error('Error en análisis:', error);
      setResults({
        success: false,
        tipo_hueso: 'error',
        nombre_hueso: 'Error',
        confianza: 0,
        imagen_url: '',
        mensaje: error instanceof Error ? error.message : 'Error en la detección'
      });
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleResetAnalysis = () => {
    setIsAnalyzed(false);
    setResults(null);
    setBoundingBoxes([]);
    // Mantener la imagen seleccionada para poder volver a editarla
  };

  const extractBoundingBoxes = (workflowResult: any): BoundingBox[] => {
    const boxes: BoundingBox[] = [];
    
    try {
      // Función recursiva mejorada para encontrar todas las predictions
      const findAllPredictions = (obj: any, path = ''): void => {
        if (Array.isArray(obj)) {
          obj.forEach((item, index) => {
            findAllPredictions(item, `${path}[${index}]`);
          });
        } else if (obj && typeof obj === 'object') {
          // Buscar predictions en cualquier lugar de la estructura
          if (obj.predictions) {
            let predictionsArray = obj.predictions;
            
            // Si predictions es un objeto con predictions adentro
            if (typeof predictionsArray === 'object' && predictionsArray.predictions) {
              predictionsArray = predictionsArray.predictions;
            }
            
            // Si es array, procesar cada prediction
            if (Array.isArray(predictionsArray)) {
              console.log(`Encontré ${predictionsArray.length} predictions en ${path}:`, predictionsArray);
              
              predictionsArray.forEach((pred: any, idx: number) => {
                if (pred && typeof pred === 'object' && 
                    pred.x !== undefined && pred.y !== undefined && 
                    pred.width && pred.height && pred.class) {
                  
                  console.log(`Processing prediction ${idx}:`, pred);
                  
                  // Convertir a formato BoundingBox con ID único
                  boxes.push({
                    id: `ai-${idx}-${Date.now()}`,
                    x: pred.x,
                    y: pred.y,
                    width: pred.width,
                    height: pred.height,
                    class: pred.class,
                    confidence: pred.confidence || 0,
                    color: getColorForClass(pred.class)
                  });
                }
              });
            }
          }
          
          // Continuar búsqueda recursiva en todas las propiedades
          Object.entries(obj).forEach(([key, value]) => {
            const newPath = path ? `${path}.${key}` : key;
            findAllPredictions(value, newPath);
          });
        }
      };
      
      findAllPredictions(workflowResult);
      
    } catch (error) {
      console.error('Error extrayendo bounding boxes:', error);
    }
    
    console.log(`✅ Extraídos ${boxes.length} bounding boxes:`, boxes);
    return boxes;
  };

  // Función para asignar colores a las clases
  const getColorForClass = (className: string): string => {
    const colors = {
      'hueso_femur': '#4fc3f7',
      'hueso_humero': '#66bb6a',
      'hueso_tibia_y_perone': '#ff7043',
      'hueso_radio_y_cubito': '#ab47bc'
    };
    return colors[className as keyof typeof colors] || '#4fc3f7';
  };

  return (
    <MainLayout>
      <ImagePanel
        onImageSelect={handleImageSelect}
        onAnalyze={handleAnalyze}
        onResetAnalysis={handleResetAnalysis}
        selectedImage={selectedFile}
        isAnalyzing={isAnalyzing}
        isAnalyzed={isAnalyzed}
        boundingBoxes={boundingBoxes}
      />
      <ResultsPanel
        results={results}
        isAnalyzing={isAnalyzing}
      />
    </MainLayout>
  );
}

export default App;