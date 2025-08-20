// src/components/ImagePanel/ImageTools.tsx
import React from 'react';
import { darkTheme } from '../../theme/darkTheme';

export type ToolType = 'select' | 'zoom' | 'crop' | 'region' | 'pan';

interface ImageToolsProps {
  activeTool: ToolType;
  onToolChange: (tool: ToolType) => void;
  zoom: number;
  onZoomChange: (zoom: number) => void;
  onZoomIn: () => void;
  onZoomOut: () => void;
  onResetView: () => void;
  onAnalyze: () => void;
  canAnalyze: boolean;
  isAnalyzing: boolean;
  isAnalyzed: boolean;
}

const ImageTools: React.FC<ImageToolsProps> = ({
  activeTool,
  onToolChange,
  zoom,
  onZoomChange,
  onZoomIn,
  onZoomOut,
  onResetView,
  onAnalyze,
  canAnalyze,
  isAnalyzing,
  isAnalyzed
}) => {
  const handleZoomChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const newZoom = parseInt(e.target.value) / 100;
    onZoomChange(newZoom);
  };

  return (
    <div style={styles.toolbar}>
      {/* Herramientas de selección */}
      <div style={styles.toolGroup}>
        <button
          style={{
            ...styles.toolButton,
            ...(activeTool === 'select' ? styles.toolButtonActive : {})
          }}
          onClick={() => onToolChange('select')}
          title="Seleccionar (cursor normal)"
          disabled={isAnalyzed}
        >
          🖱️
        </button>
        
        <button
          style={{
            ...styles.toolButton,
            ...(activeTool === 'pan' ? styles.toolButtonActive : {})
          }}
          onClick={() => onToolChange('pan')}
          title="Mover imagen (arrastrar)"
        >
          ✋
        </button>
      </div>

      {/* Herramientas de edición */}
      <div style={styles.toolGroup}>
        <button
          style={{
            ...styles.toolButton,
            ...(activeTool === 'crop' ? styles.toolButtonActive : {})
          }}
          onClick={() => onToolChange('crop')}
          title="Recortar imagen"
          disabled={isAnalyzed}
        >
          ✂️
        </button>
        
        <button
          style={{
            ...styles.toolButton,
            ...(activeTool === 'region' ? styles.toolButtonActive : {})
          }}
          onClick={() => onToolChange('region')}
          title="Seleccionar región de interés"
          disabled={isAnalyzed}
        >
          📐
        </button>
      </div>

      {/* Herramientas de zoom */}
      <div style={styles.toolGroup}>
        <button
          style={{
            ...styles.toolButton,
            ...(activeTool === 'zoom' ? styles.toolButtonActive : {})
          }}
          onClick={() => onToolChange('zoom')}
          title="Herramienta de zoom"
        >
          🔍
        </button>
        
        <button
          style={styles.toolButton}
          onClick={onZoomOut}
          title="Alejar"
        >
          -
        </button>
        
        <select
          style={styles.zoomSelect}
          onChange={handleZoomChange}
          value={`${Math.round(zoom * 100)}`}
        >
          <option value="25">25%</option>
          <option value="50">50%</option>
          <option value="75">75%</option>
          <option value="100">100%</option>
          <option value="125">125%</option>
          <option value="150">150%</option>
          <option value="200">200%</option>
          <option value="300">300%</option>
          <option value="400">400%</option>
        </select>
        
        <button
          style={styles.toolButton}
          onClick={onZoomIn}
          title="Acercar"
        >
          +
        </button>
        
        <button
          style={styles.toolButton}
          onClick={onResetView}
          title="Ajustar a ventana"
        >
          ⬜
        </button>
      </div>

      {/* Información */}
      <div style={styles.infoGroup}>
        {isAnalyzed && (
          <span style={styles.infoText}>
            ✅ Análisis completado
          </span>
        )}
      </div>

      {/* Botón de análisis */}
      <div style={styles.analyzeGroup}>
        <button
          style={{
            ...styles.analyzeButton,
            ...(isAnalyzing ? styles.analyzeButtonDisabled : {}),
            ...(!canAnalyze ? styles.analyzeButtonHidden : {})
          }}
          onClick={onAnalyze}
          disabled={isAnalyzing || !canAnalyze}
        >
          {isAnalyzing ? (
            <>⏳ Analizando...</>
          ) : (
            <>🔬 Detectar Fracturas</>
          )}
        </button>
      </div>
    </div>
  );
};

const styles = {
  toolbar: {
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

  toolButton: {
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
    flexShrink: 0,
  } as React.CSSProperties,

  toolButtonActive: {
    backgroundColor: darkTheme.colors.primary,
    color: 'white',
  } as React.CSSProperties,

  zoomSelect: {
    backgroundColor: darkTheme.colors.buttonBg,
    border: `1px solid ${darkTheme.colors.panelBorder}`,
    borderRadius: '3px',
    color: darkTheme.colors.textPrimary,
    padding: '2px 4px',
    fontSize: '10px',
    width: '50px',
    flexShrink: 0,
  } as React.CSSProperties,

  infoGroup: {
    display: 'flex',
    alignItems: 'center',
    paddingRight: '8px',
    borderRight: `1px solid ${darkTheme.colors.toolbarBorder}`,
  } as React.CSSProperties,

  infoText: {
    fontSize: '11px',
    color: darkTheme.colors.success,
    fontWeight: 'bold',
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

  analyzeButtonHidden: {
    opacity: 0.5,
  } as React.CSSProperties,
};

export default ImageTools;