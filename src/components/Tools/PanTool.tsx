// src/components/ImagePanel/Tools/PanTool.tsx
import React, { useState } from 'react';
import { darkTheme } from '../../theme/darkTheme';

export interface PanPosition {
  x: number;
  y: number;
}

interface PanToolProps {
  isActive: boolean;
  onActivate: () => void;
  position: PanPosition;
  onPositionChange?: (position: PanPosition) => void;
  onResetPosition?: () => void;
  disabled?: boolean;
}

const PanTool: React.FC<PanToolProps> = ({
  isActive,
  onActivate,
  position,
  onPositionChange,
  onResetPosition,
  disabled = false
}) => {
  const [showControls, setShowControls] = useState(false);

  const handleToolClick = () => {
    if (!disabled) {
      onActivate();
    }
  };

  const handleResetPosition = () => {
    if (onResetPosition) {
      onResetPosition();
    }
  };

  const isPositionChanged = position.x !== 0 || position.y !== 0;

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
        title="Herramienta de desplazamiento (arrastrar imagen)"
        onMouseEnter={() => setShowControls(true)}
        onMouseLeave={() => setShowControls(false)}
      >
        ✋
      </button>

      {/* Controles de posición */}
      {showControls && isActive && (
        <div style={styles.controls}>
          <div style={styles.controlsContent}>
            <span style={styles.controlsTitle}>
              X: {Math.round(position.x)}, Y: {Math.round(position.y)}
            </span>
            {isPositionChanged && (
              <button
                style={styles.resetButton}
                onClick={handleResetPosition}
                title="Centrar imagen"
              >
                🎯
              </button>
            )}
          </div>
          <div style={styles.hint}>
            Arrastra para mover la imagen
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
    backgroundColor: darkTheme.colors.secondary,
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
    minWidth: '120px',
  } as React.CSSProperties,

  controlsContent: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: '4px',
  } as React.CSSProperties,

  controlsTitle: {
    fontSize: '10px',
    color: darkTheme.colors.textSecondary,
    fontFamily: 'monospace',
  } as React.CSSProperties,

  resetButton: {
    backgroundColor: 'transparent',
    border: 'none',
    color: darkTheme.colors.primary,
    cursor: 'pointer',
    fontSize: '10px',
    padding: '2px',
    borderRadius: '2px',
  } as React.CSSProperties,

  hint: {
    fontSize: '9px',
    color: darkTheme.colors.textMuted,
    fontStyle: 'italic',
  } as React.CSSProperties,
};

export default PanTool;