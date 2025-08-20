// src/components/ImagePanel/Tools/ZoomControls.tsx
import React from 'react';
import { darkTheme } from '../../theme/darkTheme';

interface ZoomControlsProps {
  zoom: number;
  onZoomChange: (zoom: number) => void;
  onZoomIn: () => void;
  onZoomOut: () => void;
  onZoomFit: () => void;
  onZoomActual: () => void;
  minZoom?: number;
  maxZoom?: number;
}

const ZoomControls: React.FC<ZoomControlsProps> = ({
  zoom,
  onZoomChange,
  onZoomIn,
  onZoomOut,
  onZoomFit,
  onZoomActual,
  minZoom = 0.1,
  maxZoom = 5
}) => {
  const handleZoomSelectChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const newZoom = parseInt(e.target.value) / 100;
    onZoomChange(newZoom);
  };

  const zoomPercentage = Math.round(zoom * 100);

  const canZoomIn = zoom < maxZoom;
  const canZoomOut = zoom > minZoom;

  return (
    <div style={styles.container}>
      {/* Zoom out */}
      <button
        style={{
          ...styles.zoomButton,
          ...(canZoomOut ? {} : styles.zoomButtonDisabled)
        }}
        onClick={onZoomOut}
        disabled={!canZoomOut}
        title="Alejar (Ctrl + -)"
      >
        -
      </button>

      {/* Zoom selector */}
      <select
        style={styles.zoomSelect}
        onChange={handleZoomSelectChange}
        value={zoomPercentage}
        title="Nivel de zoom"
      >
        <option value="10">10%</option>
        <option value="25">25%</option>
        <option value="50">50%</option>
        <option value="75">75%</option>
        <option value="100">100%</option>
        <option value="125">125%</option>
        <option value="150">150%</option>
        <option value="200">200%</option>
        <option value="300">300%</option>
        <option value="400">400%</option>
        <option value="500">500%</option>
      </select>

      {/* Zoom in */}
      <button
        style={{
          ...styles.zoomButton,
          ...(canZoomIn ? {} : styles.zoomButtonDisabled)
        }}
        onClick={onZoomIn}
        disabled={!canZoomIn}
        title="Acercar (Ctrl + +)"
      >
        +
      </button>

      {/* Separador */}
      <div style={styles.separator} />

      {/* Zoom to fit */}
      <button
        style={styles.fitButton}
        onClick={onZoomFit}
        title="Ajustar a ventana (Ctrl + 0)"
      >
        ⬜
      </button>

      {/* Zoom 100% */}
      <button
        style={styles.actualButton}
        onClick={onZoomActual}
        title="Tamaño real (Ctrl + 1)"
      >
        1:1
      </button>
    </div>
  );
};

const styles = {
  container: {
    display: 'flex',
    alignItems: 'center',
    gap: '2px',
  } as React.CSSProperties,

  zoomButton: {
    width: '24px',
    height: '24px',
    backgroundColor: 'transparent',
    border: `1px solid ${darkTheme.colors.panelBorder}`,
    borderRadius: '3px',
    color: darkTheme.colors.textPrimary,
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '12px',
    fontWeight: 'bold',
    transition: darkTheme.transitions.fast,
  } as React.CSSProperties,

  zoomButtonDisabled: {
    opacity: 0.5,
    cursor: 'not-allowed',
  } as React.CSSProperties,

  zoomSelect: {
    backgroundColor: darkTheme.colors.buttonBg,
    border: `1px solid ${darkTheme.colors.panelBorder}`,
    borderRadius: '3px',
    color: darkTheme.colors.textPrimary,
    padding: '2px 4px',
    fontSize: '10px',
    width: '55px',
    cursor: 'pointer',
  } as React.CSSProperties,

  separator: {
    width: '1px',
    height: '20px',
    backgroundColor: darkTheme.colors.panelBorder,
    margin: '0 4px',
  } as React.CSSProperties,

  fitButton: {
    width: '24px',
    height: '24px',
    backgroundColor: 'transparent',
    border: `1px solid ${darkTheme.colors.panelBorder}`,
    borderRadius: '3px',
    color: darkTheme.colors.textSecondary,
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '10px',
    transition: darkTheme.transitions.fast,
  } as React.CSSProperties,

  actualButton: {
    width: '28px',
    height: '24px',
    backgroundColor: 'transparent',
    border: `1px solid ${darkTheme.colors.panelBorder}`,
    borderRadius: '3px',
    color: darkTheme.colors.textSecondary,
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '9px',
    fontWeight: 'bold',
    transition: darkTheme.transitions.fast,
  } as React.CSSProperties,
};

export default ZoomControls;