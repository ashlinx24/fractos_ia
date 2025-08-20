// src/components/ImagePanel/ImageViewer.tsx
import React, { useRef, useState, useEffect } from 'react';
import { darkTheme } from '../../theme/darkTheme';
import ImageBoxes, { type BoundingBox } from './ImageBoxes';
import type { ToolType } from './ImageTools';

interface CropArea {
  x: number;
  y: number;
  width: number;
  height: number;
}

interface RegionOfInterest {
  x: number;
  y: number;
  width: number;
  height: number;
}

interface ImageViewerProps {
  imageSrc: string;
  activeTool: ToolType;
  zoom: number;
  boundingBoxes?: BoundingBox[];
  isAnalyzed: boolean;
  onCropAreaChange?: (area: CropArea | null) => void;
  onRegionChange?: (region: RegionOfInterest | null) => void;
}

const ImageViewer: React.FC<ImageViewerProps> = ({
  imageSrc,
  activeTool,
  zoom,
  boundingBoxes = [],
  isAnalyzed,
  onCropAreaChange,
  onRegionChange
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLImageElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });
  const [imagePosition, setImagePosition] = useState({ x: 0, y: 0 });
  const [cropArea, setCropArea] = useState<CropArea | null>(null);
  const [regionOfInterest, setRegionOfInterest] = useState<RegionOfInterest | null>(null);
  const [isCreatingSelection, setIsCreatingSelection] = useState(false);

  // Reset position when image changes
  useEffect(() => {
    setImagePosition({ x: 0, y: 0 });
    setCropArea(null);
    setRegionOfInterest(null);
  }, [imageSrc]);

  const handleMouseDown = (e: React.MouseEvent) => {
    if (!containerRef.current || !imageRef.current) return;

    const rect = containerRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    if (activeTool === 'pan') {
      setIsDragging(true);
      setDragStart({ x: x - imagePosition.x, y: y - imagePosition.y });
    } else if ((activeTool === 'crop' || activeTool === 'region') && !isAnalyzed) {
      setIsCreatingSelection(true);
      setDragStart({ x, y });
      
      if (activeTool === 'crop') {
        setCropArea({ x, y, width: 0, height: 0 });
        setRegionOfInterest(null);
      } else {
        setRegionOfInterest({ x, y, width: 0, height: 0 });
        setCropArea(null);
      }
    }
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!containerRef.current) return;

    const rect = containerRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    if (isDragging && activeTool === 'pan') {
      setImagePosition({
        x: x - dragStart.x,
        y: y - dragStart.y
      });
    } else if (isCreatingSelection && !isAnalyzed) {
      const width = Math.abs(x - dragStart.x);
      const height = Math.abs(y - dragStart.y);
      const startX = Math.min(x, dragStart.x);
      const startY = Math.min(y, dragStart.y);

      if (activeTool === 'crop') {
        setCropArea({ x: startX, y: startY, width, height });
      } else if (activeTool === 'region') {
        setRegionOfInterest({ x: startX, y: startY, width, height });
      }
    }
  };

  const handleMouseUp = () => {
    setIsDragging(false);
    setIsCreatingSelection(false);

    // Notify parent components of changes
    if (activeTool === 'crop' && cropArea && onCropAreaChange) {
      onCropAreaChange(cropArea);
    } else if (activeTool === 'region' && regionOfInterest && onRegionChange) {
      onRegionChange(regionOfInterest);
    }
  };

  const handleWheel = (e: React.WheelEvent) => {
    if (activeTool === 'zoom') {
      e.preventDefault();
      // Zoom functionality handled by parent
    }
  };

  const getCursorStyle = () => {
    switch (activeTool) {
      case 'pan':
        return isDragging ? 'grabbing' : 'grab';
      case 'zoom':
        return 'zoom-in';
      case 'crop':
      case 'region':
        return isAnalyzed ? 'default' : 'crosshair';
      default:
        return 'default';
    }
  };

  return (
    <div
      ref={containerRef}
      style={{
        ...styles.container,
        cursor: getCursorStyle()
      }}
      onMouseDown={handleMouseDown}
      onMouseMove={handleMouseMove}
      onMouseUp={handleMouseUp}
      onMouseLeave={handleMouseUp}
      onWheel={handleWheel}
    >
      <div
        style={{
          ...styles.imageContainer,
          transform: `translate(${imagePosition.x}px, ${imagePosition.y}px) scale(${zoom})`,
        }}
      >
        <img
          ref={imageRef}
          src={imageSrc}
          alt="Radiografía"
          style={styles.image}
          draggable={false}
        />

        {/* Bounding boxes overlay (solo después del análisis) */}
        {isAnalyzed && (
          <ImageBoxes
            boundingBoxes={boundingBoxes}
            imageElement={imageRef.current}
          />
        )}
      </div>

      {/* Crop overlay */}
      {cropArea && cropArea.width > 0 && cropArea.height > 0 && (
        <div
          style={{
            ...styles.cropOverlay,
            left: `${cropArea.x}px`,
            top: `${cropArea.y}px`,
            width: `${cropArea.width}px`,
            height: `${cropArea.height}px`,
          }}
        >
          <div style={styles.cropLabel}>Área de recorte</div>
        </div>
      )}

      {/* Region of interest overlay */}
      {regionOfInterest && regionOfInterest.width > 0 && regionOfInterest.height > 0 && (
        <div
          style={{
            ...styles.regionOverlay,
            left: `${regionOfInterest.x}px`,
            top: `${regionOfInterest.y}px`,
            width: `${regionOfInterest.width}px`,
            height: `${regionOfInterest.height}px`,
          }}
        >
          <div style={styles.regionLabel}>Región de interés</div>
        </div>
      )}

      {/* Tool hints */}
      {!isAnalyzed && (
        <div style={styles.toolHints}>
          {activeTool === 'crop' && 'Arrastra para seleccionar área de recorte'}
          {activeTool === 'region' && 'Arrastra para marcar región de interés'}
          {activeTool === 'pan' && 'Arrastra para mover la imagen'}
          {activeTool === 'zoom' && 'Haz clic para acercar, Shift+clic para alejar'}
        </div>
      )}
    </div>
  );
};

const styles = {
  container: {
    width: '100%',
    height: '100%',
    backgroundColor: darkTheme.colors.imageBg,
    position: 'relative',
    overflow: 'hidden',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  } as React.CSSProperties,

  imageContainer: {
    position: 'relative',
    transition: 'transform 0.1s ease-out',
    transformOrigin: 'center center',
  } as React.CSSProperties,

  image: {
    display: 'block',
    maxWidth: 'none',
    maxHeight: 'none',
    userSelect: 'none',
    pointerEvents: 'none',
  } as React.CSSProperties,

  cropOverlay: {
    position: 'absolute',
    border: '2px dashed #ff7043',
    backgroundColor: 'rgba(255, 112, 67, 0.1)',
    pointerEvents: 'none',
    zIndex: 20,
  } as React.CSSProperties,

  cropLabel: {
    position: 'absolute',
    top: '-20px',
    left: '0',
    backgroundColor: '#ff7043',
    color: 'white',
    padding: '2px 6px',
    borderRadius: '3px',
    fontSize: '10px',
    fontWeight: 'bold',
    whiteSpace: 'nowrap',
  } as React.CSSProperties,

  regionOverlay: {
    position: 'absolute',
    border: '2px dashed #66bb6a',
    backgroundColor: 'rgba(102, 187, 106, 0.1)',
    pointerEvents: 'none',
    zIndex: 20,
  } as React.CSSProperties,

  regionLabel: {
    position: 'absolute',
    top: '-20px',
    left: '0',
    backgroundColor: '#66bb6a',
    color: 'white',
    padding: '2px 6px',
    borderRadius: '3px',
    fontSize: '10px',
    fontWeight: 'bold',
    whiteSpace: 'nowrap',
  } as React.CSSProperties,

  toolHints: {
    position: 'absolute',
    bottom: '10px',
    left: '50%',
    transform: 'translateX(-50%)',
    backgroundColor: 'rgba(0, 0, 0, 0.8)',
    color: 'white',
    padding: '6px 12px',
    borderRadius: '4px',
    fontSize: '11px',
    pointerEvents: 'none',
    zIndex: 30,
  } as React.CSSProperties,
};

export default ImageViewer;