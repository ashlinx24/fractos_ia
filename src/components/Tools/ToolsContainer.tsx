// src/components/ImagePanel/Tools/ToolsContainer.tsx
import React, { useState } from 'react';
import { darkTheme } from '../../theme/darkTheme';
import BoundingBoxTool, { type BoundingBox } from './BoundingBoxTool';
import CropTool, { type CropArea } from './CropTool';
import ZoomControls from './ZoomControls';
import PanTool, { type PanPosition } from './PanTool';
import RegionTool, { type RegionOfInterest } from './RegionTool';

export type ActiveTool = 'select' | 'pan' | 'crop' | 'region' | 'boundingBox' | 'zoom';


interface ToolsContainerProps {
  // Estado general
  hasImage: boolean;
  isAnalyzed: boolean;
  isAnalyzing: boolean;
  
  // Tool state
  activeTool?: ActiveTool;
  onToolChange?: (tool: ActiveTool) => void;
  
  // Zoom
  zoom: number;
  onZoomChange: (zoom: number) => void;
  
  // Pan
  panPosition: PanPosition;
  onPanPositionChange: (position: PanPosition) => void;
  
  // Crop
  cropArea: CropArea | null;
  onCropAreaChange: (area: CropArea | null) => void;
  onApplyCrop?: () => void;
  
  // Regions
  regions: RegionOfInterest[];
  onRegionCreate?: (region: RegionOfInterest) => void;
  onRegionUpdate?: (id: string, region: Partial<RegionOfInterest>) => void;
  onRegionDelete?: (id: string) => void;
  
  // Bounding Boxes
  boundingBoxes: BoundingBox[];
  onBoundingBoxCreate?: (box: BoundingBox) => void;
  onBoundingBoxUpdate?: (id: string, box: Partial<BoundingBox>) => void;
  onBoundingBoxDelete?: (id: string) => void;
  
  // Analysis
  onAnalyze?: () => void;
  onResetAnalysis?: () => void;
}

const ToolsContainer: React.FC<ToolsContainerProps> = ({
  hasImage,
  isAnalyzed,
  isAnalyzing,
  activeTool = 'select',
  onToolChange,
  zoom,
  onZoomChange,
  panPosition,
  onPanPositionChange,
  cropArea,
  onCropAreaChange,
  onApplyCrop,
  regions,
  onRegionCreate,
  onRegionUpdate,
  onRegionDelete,
  boundingBoxes,
  onBoundingBoxCreate,
  onBoundingBoxUpdate,
  onBoundingBoxDelete,
  onAnalyze,
  onResetAnalysis
}) => {
  const handleToolChange = (tool: ActiveTool) => {
    if (onToolChange) {
      onToolChange(tool);
    }
  };

  // Funciones de zoom
  const handleZoomIn = () => {
    const newZoom = Math.min(zoom * 1.25, 5);
    onZoomChange(newZoom);
  };

  const handleZoomOut = () => {
    const newZoom = Math.max(zoom * 0.8, 0.1);
    onZoomChange(newZoom);
  };

  const handleZoomFit = () => {
    onZoomChange(1);
    onPanPositionChange({ x: 0, y: 0 });
  };

  const handleZoomActual = () => {
    onZoomChange(1);
  };

  // Funciones de pan
  const handleResetPan = () => {
    onPanPositionChange({ x: 0, y: 0 });
  };

  // Funciones de crop
  const handleCancelCrop = () => {
    onCropAreaChange(null);
    handleToolChange('select');
  };

  const handleApplyCrop = () => {
    if (onApplyCrop) {
      onApplyCrop();
    }
    handleToolChange('select');
  };

  // Funciones de regions
  const handleClearAllRegions = () => {
    regions.forEach(region => {
      if (onRegionDelete) {
        onRegionDelete(region.id);
      }
    });
  };

  // Funciones de bounding boxes
  const handleClearAllBoundingBoxes = () => {
    boundingBoxes.forEach(box => {
      if (onBoundingBoxDelete) {
        onBoundingBoxDelete(box.id);
      }
    });
  };

  const canEditImage = hasImage && !isAnalyzed;

  return (
    <div style={styles.container}>
      {/* Herramientas básicas */}
      <div style={styles.toolGroup}>
        <button
          style={{
            ...styles.selectButton,
            ...(activeTool === 'select' ? styles.selectButtonActive : {})
          }}
          onClick={() => handleToolChange('select')}
          title="Herramienta de selección"
        >
          🖱️
        </button>

        <PanTool
          isActive={activeTool === 'pan'}
          onActivate={() => handleToolChange('pan')}
          position={panPosition}
          onPositionChange={onPanPositionChange}
          onResetPosition={handleResetPan}
        />
      </div>

      {/* Herramientas de edición (solo antes del análisis) */}
      {canEditImage && (
        <div style={styles.toolGroup}>
          <CropTool
            isActive={activeTool === 'crop'}
            onActivate={() => handleToolChange('crop')}
            cropArea={cropArea}
            onCropAreaChange={onCropAreaChange}
            onApplyCrop={handleApplyCrop}
            onCancelCrop={handleCancelCrop}
          />

          <RegionTool
            isActive={activeTool === 'region'}
            onActivate={() => handleToolChange('region')}
            regions={regions}
            onRegionCreate={onRegionCreate}
            onRegionUpdate={onRegionUpdate}
            onRegionDelete={onRegionDelete}
            onClearAllRegions={handleClearAllRegions}
          />

          <BoundingBoxTool
            isActive={activeTool === 'boundingBox'}
            onActivate={() => handleToolChange('boundingBox')}
            boundingBoxes={boundingBoxes}
            onBoundingBoxCreate={onBoundingBoxCreate}
            onBoundingBoxUpdate={onBoundingBoxUpdate}
            onBoundingBoxDelete={onBoundingBoxDelete}
          />
        </div>
      )}

      {/* Controles de zoom (siempre disponibles) */}
      <div style={styles.toolGroup}>
        <ZoomControls
          zoom={zoom}
          onZoomChange={onZoomChange}
          onZoomIn={handleZoomIn}
          onZoomOut={handleZoomOut}
          onZoomFit={handleZoomFit}
          onZoomActual={handleZoomActual}
        />
      </div>

      {/* Estado del análisis con botón volver */}
      {isAnalyzed && (
        <div style={styles.statusGroup}>
          <span style={styles.statusText}>
            ✅ Análisis completado
          </span>
          {onResetAnalysis && (
            <button
              style={styles.backButton}
              onClick={onResetAnalysis}
              title="Volver a editar imagen"
            >
              ↩️ Volver
            </button>
          )}
        </div>
      )}

      {/* Botón de análisis */}
      {canEditImage && onAnalyze && (
        <div style={styles.analyzeGroup}>
          <button
            style={{
              ...styles.analyzeButton,
              ...(isAnalyzing ? styles.analyzeButtonDisabled : {})
            }}
            onClick={onAnalyze}
            disabled={isAnalyzing}
          >
            {isAnalyzing ? (
              <>⏳ Analizando...</>
            ) : (
              <>🔬 Detectar Fracturas</>
            )}
          </button>
        </div>
      )}
    </div>
  );
};

const styles = {
  container: {
    height: '42px',
    backgroundColor: darkTheme.colors.toolbarBg,
    borderBottom: `1px solid ${darkTheme.colors.toolbarBorder}`,
    display: 'flex',
    alignItems: 'center',
    padding: '0 8px',
    gap: '8px',
    flexShrink: 0,
    overflow: 'hidden',
  } as React.CSSProperties,

  toolGroup: {
    display: 'flex',
    alignItems: 'center',
    gap: '2px',
    paddingRight: '8px',
    borderRight: `1px solid ${darkTheme.colors.toolbarBorder}`,
    flexShrink: 0,
  } as React.CSSProperties,

  selectButton: {
    width: '28px',
    height: '28px',
    backgroundColor: 'transparent',
    border: 'none',
    borderRadius: '4px',
    color: darkTheme.colors.textSecondary,
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '12px',
    transition: darkTheme.transitions.fast,
  } as React.CSSProperties,

  selectButtonActive: {
    backgroundColor: darkTheme.colors.primary,
    color: 'white',
  } as React.CSSProperties,

  statusGroup: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    paddingRight: '8px',
    borderRight: `1px solid ${darkTheme.colors.toolbarBorder}`,
  } as React.CSSProperties,

  statusText: {
    fontSize: '11px',
    color: darkTheme.colors.success,
    fontWeight: 'bold',
  } as React.CSSProperties,

  backButton: {
    backgroundColor: darkTheme.colors.warning,
    color: 'white',
    border: 'none',
    borderRadius: '3px',
    padding: '4px 8px',
    fontSize: '10px',
    fontWeight: 'bold',
    cursor: 'pointer',
    transition: darkTheme.transitions.fast,
    whiteSpace: 'nowrap',
  } as React.CSSProperties,

  analyzeGroup: {
    marginLeft: 'auto',
    flexShrink: 0,
  } as React.CSSProperties,

  analyzeButton: {
    backgroundColor: darkTheme.colors.primary,
    color: 'white',
    border: 'none',
    borderRadius: '4px',
    padding: '6px 12px',
    fontSize: '11px',
    fontWeight: 'bold',
    cursor: 'pointer',
    transition: darkTheme.transitions.fast,
    whiteSpace: 'nowrap',
    flexShrink: 0,
  } as React.CSSProperties,

  analyzeButtonDisabled: {
    backgroundColor: darkTheme.colors.buttonBg,
    cursor: 'not-allowed',
  } as React.CSSProperties,
};

export default ToolsContainer;