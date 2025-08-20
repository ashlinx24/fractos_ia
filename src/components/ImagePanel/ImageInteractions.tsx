// src/components/ImagePanel/ImageInteractions.tsx
import React, { useRef, useState, useCallback } from 'react';
import type { CropArea } from '../Tools/CropTool';
import type { PanPosition } from '../Tools/PanTool';
import type { RegionOfInterest } from '../Tools/RegionTool';
import type { BoundingBox } from './ImageBoxes';

export type ActiveTool = 'select' | 'pan' | 'crop' | 'region' | 'boundingBox' | 'zoom';
// src/components/ImagePanel/ImageInteractions.tsx

interface ImageInteractionsProps {
  children: React.ReactNode;
  activeTool: ActiveTool;
  zoom: number;
  panPosition: PanPosition;
  onPanPositionChange: (position: PanPosition) => void;
  onCropAreaChange?: (area: CropArea | null) => void;
  onRegionCreate?: (region: RegionOfInterest) => void;
  onBoundingBoxCreate?: (box: BoundingBox) => void;
  onZoomChange?: (zoom: number) => void;
  disabled?: boolean;
}

const ImageInteractions: React.FC<ImageInteractionsProps> = ({
  children,
  activeTool,
  zoom,
  panPosition,
  onPanPositionChange,
  onCropAreaChange,
  onRegionCreate,
  onBoundingBoxCreate,
  onZoomChange,
  disabled = false
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });
  const [currentSelection, setCurrentSelection] = useState<{
    x: number;
    y: number;
    width: number;
    height: number;
  } | null>(null);

  // ZOOM con rueda del mouse - SIEMPRE ACTIVO
  const handleWheel = useCallback((e: React.WheelEvent) => {
    e.preventDefault();
    if (!onZoomChange || disabled) return;
    
    console.log('🎯 Wheel event:', { deltaY: e.deltaY, currentZoom: zoom });
    
    const zoomFactor = e.deltaY > 0 ? 0.9 : 1.1;
    const newZoom = Math.max(0.1, Math.min(5, zoom * zoomFactor));
    
    console.log('🔍 New zoom:', newZoom);
    onZoomChange(newZoom);
  }, [zoom, onZoomChange, disabled]);

  const handleMouseDown = useCallback((e: React.MouseEvent) => {
    if (disabled || !containerRef.current) return;

    console.log('🖱️ Mouse down:', { activeTool, button: e.button });

    const rect = containerRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    setDragStart({ x, y });
    setIsDragging(true);

    if (activeTool === 'crop' || activeTool === 'region' || activeTool === 'boundingBox') {
      setCurrentSelection({ x, y, width: 0, height: 0 });
      console.log('📐 Starting selection:', { x, y, tool: activeTool });
    }
  }, [activeTool, disabled]);

  const handleMouseMove = useCallback((e: React.MouseEvent) => {
    if (!isDragging || !containerRef.current) return;

    const rect = containerRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    if (activeTool === 'pan') {
      const deltaX = x - dragStart.x;
      const deltaY = y - dragStart.y;
      const newPosition = {
        x: panPosition.x + deltaX,
        y: panPosition.y + deltaY
      };
      
      console.log('✋ Panning:', newPosition);
      onPanPositionChange(newPosition);
      setDragStart({ x, y });
      
    } else if (activeTool === 'crop' || activeTool === 'region' || activeTool === 'boundingBox') {
      const width = Math.abs(x - dragStart.x);
      const height = Math.abs(y - dragStart.y);
      const startX = Math.min(x, dragStart.x);
      const startY = Math.min(y, dragStart.y);

      const selection = {
        x: startX,
        y: startY,
        width,
        height
      };

      setCurrentSelection(selection);
      console.log('📏 Selection update:', selection);

      // Para crop, actualizar en tiempo real
      if (activeTool === 'crop' && onCropAreaChange) {
        onCropAreaChange(selection);
      }
    }
  }, [isDragging, activeTool, dragStart, panPosition, onPanPositionChange, onCropAreaChange]);

  const handleMouseUp = useCallback(() => {
    if (!isDragging) return;

    console.log('🖱️ Mouse up:', { currentSelection, activeTool });
    setIsDragging(false);

    if (currentSelection && currentSelection.width > 10 && currentSelection.height > 10) {
      const { x, y, width, height } = currentSelection;

      if (activeTool === 'region' && onRegionCreate) {
        const region: RegionOfInterest = {
          id: `region-${Date.now()}`,
          x,
          y,
          width,
          height,
          label: `Región ${width}×${height}`,
          priority: 'medium'
        };
        console.log('📍 Creating region:', region);
        onRegionCreate(region);
        
      } else if (activeTool === 'boundingBox' && onBoundingBoxCreate) {
        const box: BoundingBox = {
          id: `bbox-${Date.now()}`,
          x: x + width / 2, // Convertir a center-based
          y: y + height / 2,
          width,
          height,
          class: 'manual',
          confidence: 1.0,
          label: 'Manual',
          color: '#4fc3f7'
        };
        console.log('📦 Creating bounding box:', box);
        onBoundingBoxCreate(box);
      }
    }

    setCurrentSelection(null);
  }, [isDragging, currentSelection, activeTool, onRegionCreate, onBoundingBoxCreate]);

  const getCursor = () => {
    if (disabled) return 'default';
    
    switch (activeTool) {
      case 'pan':
        return isDragging ? 'grabbing' : 'grab';
      case 'zoom':
        return 'zoom-in';
      case 'crop':
      case 'region':
      case 'boundingBox':
        return 'crosshair';
      default:
        return 'default';
    }
  };

  return (
    <div
      ref={containerRef}
      style={{
        width: '100%',
        height: '100%',
        position: 'relative',
        cursor: getCursor(),
        userSelect: 'none'
      }}
      onMouseDown={handleMouseDown}
      onMouseMove={handleMouseMove}
      onMouseUp={handleMouseUp}
      onMouseLeave={handleMouseUp}
      onWheel={handleWheel}
    >
      {children}
      
      {/* Overlay de selección temporal */}
      {currentSelection && currentSelection.width > 0 && currentSelection.height > 0 && (
        <div
          style={{
            position: 'absolute',
            left: `${currentSelection.x}px`,
            top: `${currentSelection.y}px`,
            width: `${currentSelection.width}px`,
            height: `${currentSelection.height}px`,
            border: getSelectionBorder(),
            backgroundColor: getSelectionBackground(),
            pointerEvents: 'none',
            zIndex: 30
          }}
        >
          <div
            style={{
              position: 'absolute',
              top: '-20px',
              left: '0',
              backgroundColor: getSelectionColor(),
              color: 'white',
              padding: '2px 6px',
              borderRadius: '3px',
              fontSize: '10px',
              fontWeight: 'bold',
              whiteSpace: 'nowrap'
            }}
          >
            {getSelectionLabel()}
          </div>
        </div>
      )}
    </div>
  );

  function getSelectionBorder() {
    switch (activeTool) {
      case 'crop': return '2px dashed #ff7043';
      case 'region': return '2px dashed #66bb6a';
      case 'boundingBox': return '2px dashed #4fc3f7';
      default: return '2px dashed #ffffff';
    }
  }

  function getSelectionBackground() {
    switch (activeTool) {
      case 'crop': return 'rgba(255, 112, 67, 0.1)';
      case 'region': return 'rgba(102, 187, 106, 0.1)';
      case 'boundingBox': return 'rgba(79, 195, 247, 0.1)';
      default: return 'rgba(255, 255, 255, 0.1)';
    }
  }

  function getSelectionColor() {
    switch (activeTool) {
      case 'crop': return '#ff7043';
      case 'region': return '#66bb6a';
      case 'boundingBox': return '#4fc3f7';
      default: return '#ffffff';
    }
  }

  function getSelectionLabel() {
    const size = currentSelection ? `${Math.round(currentSelection.width)}×${Math.round(currentSelection.height)}` : '';
    switch (activeTool) {
      case 'crop': return `Recorte ${size}`;
      case 'region': return `Región ${size}`;
      case 'boundingBox': return `Cuadro ${size}`;
      default: return size;
    }
  }
};

export default ImageInteractions;