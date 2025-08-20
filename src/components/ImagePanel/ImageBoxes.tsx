// src/components/ImagePanel/ImageBoxes.tsx
import React from 'react';
import { darkTheme } from '../../theme/darkTheme';

export interface BoundingBox {
  id?: string;
  x: number;
  y: number;
  width: number;
  height: number;
  class: string;
  confidence: number;
  label?: string;
  color?: string;
}

interface ImageBoxesProps {
  boundingBoxes: BoundingBox[];
  imageElement?: HTMLImageElement | null;
}

const ImageBoxes: React.FC<ImageBoxesProps> = ({ 
  boundingBoxes, 
  imageElement 
}) => {
  if (!boundingBoxes.length || !imageElement) {
    return null;
  }

  // Obtener las dimensiones de la imagen mostrada
  const imageRect = imageElement.getBoundingClientRect();
  const containerRect = imageElement.parentElement?.getBoundingClientRect();
  
  if (!containerRect) return null;

  // Dimensiones naturales de la imagen
  const naturalWidth = imageElement.naturalWidth;
  const naturalHeight = imageElement.naturalHeight;
  
  // Dimensiones mostradas de la imagen (respetando aspect ratio)
  const displayWidth = imageElement.offsetWidth;
  const displayHeight = imageElement.offsetHeight;

  // Escalas para convertir coordenadas
  const scaleX = displayWidth / naturalWidth;
  const scaleY = displayHeight / naturalHeight;

  const getBoxColor = (className: string) => {
    const colors = {
      'hueso_femur': '#4fc3f7',
      'hueso_humero': '#66bb6a',
      'hueso_tibia_y_perone': '#ff7043',
      'hueso_radio_y_cubito': '#ab47bc'
    };
    return colors[className as keyof typeof colors] || '#4fc3f7';
  };

  const getBoxName = (className: string) => {
    const names = {
      'hueso_femur': 'Fémur',
      'hueso_humero': 'Húmero',
      'hueso_tibia_y_perone': 'Tibia y Peroné',
      'hueso_radio_y_cubito': 'Radio y Cúbito'
    };
    return names[className as keyof typeof names] || className;
  };

  return (
    <div style={styles.container}>
      {boundingBoxes.map((box, index) => {
        // Roboflow envía coordenadas del centro (x, y) y dimensiones (width, height)
        // Convertir a coordenadas top-left
        const centerX = box.x;
        const centerY = box.y;
        const boxWidth = box.width;
        const boxHeight = box.height;
        
        // Calcular top-left en coordenadas de la imagen original
        const leftX = centerX - (boxWidth / 2);
        const topY = centerY - (boxHeight / 2);
        
        // Escalar a las dimensiones mostradas
        const scaledX = leftX * scaleX;
        const scaledY = topY * scaleY;
        const scaledWidth = boxWidth * scaleX;
        const scaledHeight = boxHeight * scaleY;
        
        const boxColor = getBoxColor(box.class);
        const boxName = getBoxName(box.class);

        // Log para debugging
        console.log(`Box ${index} (${box.class}):`, {
          original: { centerX, centerY, boxWidth, boxHeight },
          topLeft: { leftX, topY },
          scaled: { scaledX, scaledY, scaledWidth, scaledHeight },
          scales: { scaleX, scaleY },
          imageDimensions: { naturalWidth, naturalHeight, displayWidth, displayHeight }
        });

        return (
          <div
            key={index}
            style={{
              ...styles.boundingBox,
              left: `${scaledX}px`,
              top: `${scaledY}px`,
              width: `${scaledWidth}px`,
              height: `${scaledHeight}px`,
              borderColor: boxColor,
              backgroundColor: `${boxColor}20`,
            }}
          >
            <div 
              style={{
                ...styles.boundingBoxLabel,
                backgroundColor: boxColor,
              }}
            >
              <span style={styles.boundingBoxClass}>{boxName}</span>
              <span style={styles.boundingBoxConfidence}>
                {Math.round(box.confidence * 100)}%
              </span>
            </div>
          </div>
        );
      })}
    </div>
  );
};

const styles = {
  container: {
    position: 'absolute',
    top: 0,
    left: 0,
    width: '100%',
    height: '100%',
    pointerEvents: 'none',
    zIndex: 10,
  } as React.CSSProperties,

  boundingBox: {
    position: 'absolute',
    border: '2px solid',
    borderRadius: '4px',
    pointerEvents: 'auto',
    cursor: 'pointer',
    transition: 'opacity 0.2s ease',
  } as React.CSSProperties,

  boundingBoxLabel: {
    position: 'absolute',
    top: '-26px',
    left: '0',
    color: 'white',
    padding: '3px 8px',
    borderRadius: '4px',
    fontSize: '11px',
    fontWeight: 'bold',
    whiteSpace: 'nowrap',
    display: 'flex',
    alignItems: 'center',
    gap: '5px',
    boxShadow: darkTheme.shadows.small,
  } as React.CSSProperties,

  boundingBoxClass: {
    fontWeight: 'bold',
  } as React.CSSProperties,

  boundingBoxConfidence: {
    opacity: 0.9,
    fontSize: '10px',
  } as React.CSSProperties,
};

export default ImageBoxes;