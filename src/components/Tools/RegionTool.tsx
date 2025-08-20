// src/components/ImagePanel/Tools/RegionTool.tsx
import React, { useState } from 'react';
import { darkTheme } from '../../theme/darkTheme';

export interface RegionOfInterest {
  id: string;
  x: number;
  y: number;
  width: number;
  height: number;
  label?: string;
  priority?: 'low' | 'medium' | 'high';
}

interface RegionToolProps {
  isActive: boolean;
  onActivate: () => void;
  regions: RegionOfInterest[];
  onRegionCreate?: (region: RegionOfInterest) => void;
  onRegionUpdate?: (id: string, region: Partial<RegionOfInterest>) => void;
  onRegionDelete?: (id: string) => void;
  onClearAllRegions?: () => void;
  disabled?: boolean;
}

const RegionTool: React.FC<RegionToolProps> = ({
  isActive,
  onActivate,
  regions,
  onRegionCreate,
  onRegionUpdate,
  onRegionDelete,
  onClearAllRegions,
  disabled = false
}) => {
  const [showControls, setShowControls] = useState(false);
  const [selectedPriority, setSelectedPriority] = useState<'low' | 'medium' | 'high'>('medium');

  const handleToolClick = () => {
    if (!disabled) {
      onActivate();
    }
  };

  const handleClearAll = () => {
    if (onClearAllRegions) {
      onClearAllRegions();
    }
  };

  const getPriorityColor = (priority?: string) => {
    switch (priority) {
      case 'high': return darkTheme.colors.error;
      case 'medium': return darkTheme.colors.warning;
      case 'low': return darkTheme.colors.info;
      default: return darkTheme.colors.secondary;
    }
  };

  const getPriorityIcon = (priority?: string) => {
    switch (priority) {
      case 'high': return '🔴';
      case 'medium': return '🟡';
      case 'low': return '🔵';
      default: return '⚪';
    }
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
        title="Herramienta de regiones de interés"
        onMouseEnter={() => setShowControls(true)}
        onMouseLeave={() => setShowControls(false)}
      >
        📍
      </button>

      {/* Controles de regiones */}
      {showControls && isActive && (
        <div style={styles.controls}>
          <div style={styles.controlsHeader}>
            <span style={styles.controlsTitle}>
              Regiones: {regions.length}
            </span>
            {regions.length > 0 && (
              <button
                style={styles.clearButton}
                onClick={handleClearAll}
                title="Limpiar todas las regiones"
              >
                🗑️
              </button>
            )}
          </div>

          {/* Selector de prioridad */}
          <div style={styles.prioritySelector}>
            <span style={styles.priorityLabel}>Prioridad:</span>
            <select
              style={styles.prioritySelect}
              value={selectedPriority}
              onChange={(e) => setSelectedPriority(e.target.value as 'low' | 'medium' | 'high')}
            >
              <option value="low">🔵 Baja</option>
              <option value="medium">🟡 Media</option>
              <option value="high">🔴 Alta</option>
            </select>
          </div>

          {/* Lista de regiones */}
          {regions.length > 0 && (
            <div style={styles.regionsList}>
              {regions.slice(0, 3).map((region, index) => ( // Mostrar máximo 3
                <div key={region.id} style={styles.regionItem}>
                  <span style={styles.regionIcon}>
                    {getPriorityIcon(region.priority)}
                  </span>
                  <span style={styles.regionInfo}>
                    {Math.round(region.width)}×{Math.round(region.height)}
                  </span>
                  <button
                    style={styles.deleteRegionButton}
                    onClick={() => onRegionDelete && onRegionDelete(region.id)}
                    title="Eliminar región"
                  >
                    ✕
                  </button>
                </div>
              ))}
              {regions.length > 3 && (
                <div style={styles.moreRegions}>
                  +{regions.length - 3} más...
                </div>
              )}
            </div>
          )}

          <div style={styles.hint}>
            Arrastra para crear región de interés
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
    backgroundColor: darkTheme.colors.info,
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
    padding: '8px',
    boxShadow: darkTheme.shadows.medium,
    zIndex: 100,
    minWidth: '180px',
  } as React.CSSProperties,

  controlsHeader: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: '6px',
  } as React.CSSProperties,

  controlsTitle: {
    fontSize: '10px',
    color: darkTheme.colors.textSecondary,
    fontWeight: 'bold',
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

  prioritySelector: {
    display: 'flex',
    alignItems: 'center',
    gap: '4px',
    marginBottom: '6px',
  } as React.CSSProperties,

  priorityLabel: {
    fontSize: '9px',
    color: darkTheme.colors.textMuted,
  } as React.CSSProperties,

  prioritySelect: {
    backgroundColor: darkTheme.colors.buttonBg,
    border: `1px solid ${darkTheme.colors.panelBorder}`,
    borderRadius: '2px',
    color: darkTheme.colors.textPrimary,
    fontSize: '9px',
    padding: '2px',
    flex: 1,
  } as React.CSSProperties,

  regionsList: {
    maxHeight: '80px',
    overflowY: 'auto',
    marginBottom: '4px',
  } as React.CSSProperties,

  regionItem: {
    display: 'flex',
    alignItems: 'center',
    gap: '4px',
    padding: '2px 0',
    fontSize: '9px',
  } as React.CSSProperties,

  regionIcon: {
    fontSize: '8px',
  } as React.CSSProperties,

  regionInfo: {
    flex: 1,
    color: darkTheme.colors.textSecondary,
    fontFamily: 'monospace',
  } as React.CSSProperties,

  deleteRegionButton: {
    backgroundColor: 'transparent',
    border: 'none',
    color: darkTheme.colors.error,
    cursor: 'pointer',
    fontSize: '8px',
    padding: '1px',
  } as React.CSSProperties,

  moreRegions: {
    fontSize: '8px',
    color: darkTheme.colors.textMuted,
    fontStyle: 'italic',
    textAlign: 'center',
    padding: '2px 0',
  } as React.CSSProperties,

  hint: {
    fontSize: '9px',
    color: darkTheme.colors.textMuted,
    fontStyle: 'italic',
    borderTop: `1px solid ${darkTheme.colors.panelBorder}`,
    paddingTop: '4px',
    marginTop: '4px',
  } as React.CSSProperties,
};

export default RegionTool;