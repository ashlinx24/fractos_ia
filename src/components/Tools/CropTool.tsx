// src/components/ImagePanel/Tools/CropTool.tsx
import React, { useState } from 'react';
import { darkTheme } from '../../theme/darkTheme';

export interface CropArea {
  x: number;
  y: number;
  width: number;
  height: number;
}

interface CropToolProps {
  isActive: boolean;
  onActivate: () => void;
  cropArea: CropArea | null;
  onCropAreaChange?: (area: CropArea | null) => void;
  onApplyCrop?: () => void;
  onCancelCrop?: () => void;
  disabled?: boolean;
}

const CropTool: React.FC<CropToolProps> = ({
  isActive,
  onActivate,
  cropArea,
  onCropAreaChange,
  onApplyCrop,
  onCancelCrop,
  disabled = false
}) => {
  const [showControls, setShowControls] = useState(false);

  const handleToolClick = () => {
    if (!disabled) {
      onActivate();
    }
  };

  const handleClearCrop = () => {
    if (onCropAreaChange) {
      onCropAreaChange(null);
    }
  };

  const handleApplyCrop = () => {
    if (onApplyCrop && cropArea) {
      onApplyCrop();
    }
  };

  const handleCancelCrop = () => {
    if (onCancelCrop) {
      onCancelCrop();
    }
    handleClearCrop();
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
        title="Herramienta de recorte"
        onMouseEnter={() => setShowControls(true)}
        onMouseLeave={() => setShowControls(false)}
      >
        ✂️
      </button>

      {/* Controles de recorte */}
      {showControls && isActive && (
        <div style={styles.controls}>
          <div style={styles.controlsContent}>
            {cropArea ? (
              <>
                <span style={styles.controlsTitle}>
                  {Math.round(cropArea.width)}x{Math.round(cropArea.height)}
                </span>
                <button
                  style={styles.applyButton}
                  onClick={handleApplyCrop}
                  title="Aplicar recorte"
                >
                  ✓
                </button>
                <button
                  style={styles.cancelButton}
                  onClick={handleCancelCrop}
                  title="Cancelar recorte"
                >
                  ✕
                </button>
              </>
            ) : (
              <span style={styles.controlsTitle}>
                Arrastra para recortar
              </span>
            )}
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
    backgroundColor: darkTheme.colors.accent,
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

  applyButton: {
    backgroundColor: darkTheme.colors.success,
    border: 'none',
    color: 'white',
    cursor: 'pointer',
    fontSize: '10px',
    padding: '2px 4px',
    borderRadius: '2px',
  } as React.CSSProperties,

  cancelButton: {
    backgroundColor: darkTheme.colors.error,
    border: 'none',
    color: 'white',
    cursor: 'pointer',
    fontSize: '10px',
    padding: '2px 4px',
    borderRadius: '2px',
  } as React.CSSProperties,
};

export default CropTool;