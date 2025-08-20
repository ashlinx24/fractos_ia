// src/components/ImagePanel/Tools/BoundingBoxTool.tsx
import React, { useState } from 'react';
import { darkTheme } from '../../theme/darkTheme';

export interface BoundingBox {
  id: string;
  x: number;
  y: number;
  width: number;
  height: number;
  label?: string;
  confidence?: number;
  color?: string;
}

interface BoundingBoxToolProps {
  isActive: boolean;
  onActivate: () => void;
  boundingBoxes: BoundingBox[];
  onBoundingBoxCreate?: (box: BoundingBox) => void;
  onBoundingBoxUpdate?: (id: string, box: Partial<BoundingBox>) => void;
  onBoundingBoxDelete?: (id: string) => void;
  disabled?: boolean;
}

const BoundingBoxTool: React.FC<BoundingBoxToolProps> = ({
  isActive,
  onActivate,
  boundingBoxes,
  onBoundingBoxCreate,
  onBoundingBoxUpdate,
  onBoundingBoxDelete,
  disabled = false
}) => {
  const [showControls, setShowControls] = useState(false);

  const handleToolClick = () => {
    if (!disabled) {
      onActivate();
    }
  };

  const handleClearAll = () => {
    boundingBoxes.forEach(box => {
      if (onBoundingBoxDelete) {
        onBoundingBoxDelete(box.id);
      }
    });
  };

  return (
    <div style={styles.container}>
      <button
        style={{
          ...styles.toolButton,
          ...(isActive ? styles.toolButtonActive : {}),
          ...(disabled ? styles.toolButtonDisabled : {})
        }}
        onClick={handleToolClick}
        disabled={disabled}
        title="Herramienta de cuadros delimitadores"
        onMouseEnter={() => setShowControls(true)}
        onMouseLeave={() => setShowControls(false)}
      >
        📐
      </button>

      {/* Controles adicionales */}
      {showControls && isActive && boundingBoxes.length > 0 && (
        <div style={styles.controls}>
          <div style={styles.controlsContent}>
            <span style={styles.controlsTitle}>
              Cuadros: {boundingBoxes.length}
            </span>
            <button
              style={styles.clearButton}
              onClick={handleClearAll}
              title="Limpiar todos los cuadros"
            >
              🗑️
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

const styles = {
  container: {
    position: 'relative',
    display: 'inline-block',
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
  } as React.CSSProperties,

  toolButtonActive: {
    backgroundColor: darkTheme.colors.primary,
    color: 'white',
  } as React.CSSProperties,

  toolButtonDisabled: {
    opacity: 0.5,
    cursor: 'not-allowed',
  } as React.CSSProperties,

  controls: {
    position: 'absolute',
    top: '100%',
    left: '0',
    marginTop: '4px',
    backgroundColor: darkTheme.colors.backgroundSecondary,
    border: `1px solid ${darkTheme.colors.panelBorder}`,
    borderRadius: '4px',
    padding: '6px',
    boxShadow: darkTheme.shadows.medium,
    zIndex: 100,
    whiteSpace: 'nowrap',
  } as React.CSSProperties,

  controlsContent: {
    display: 'flex',
    alignItems: 'center',
    gap: '6px',
  } as React.CSSProperties,

  controlsTitle: {
    fontSize: '10px',
    color: darkTheme.colors.textSecondary,
  } as React.CSSProperties,

  clearButton: {
    backgroundColor: 'transparent',
    border: 'none',
    color: darkTheme.colors.error,
    cursor: 'pointer',
    fontSize: '10px',
    padding: '2px',
    borderRadius: '2px',
  } as React.CSSProperties,
};

export default BoundingBoxTool;