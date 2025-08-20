// src/components/ResultsPanel/ResultsPanel.tsx
import React from 'react';
import { darkTheme } from '../../theme/darkTheme';
import type { DeteccionResultado } from '../../types';

interface ResultsPanelProps {
  results?: DeteccionResultado | null;
  isAnalyzing?: boolean;
}

const ResultsPanel: React.FC<ResultsPanelProps> = ({ results, isAnalyzing }) => {
  return (
    <div style={styles.container}>
      {/* Header del panel */}
      <div style={styles.header}>
        <div style={styles.headerIcon}>🎯</div>
        <h2 style={styles.headerTitle}>Resultados del Análisis</h2>
        <button style={styles.downloadButton} title="Descargar reporte">
          ⬇️
        </button>
      </div>

      {/* Contenido con scroll */}
      <div style={styles.content}>
        {isAnalyzing ? (
          // Estado de carga
          <div style={styles.loadingState}>
            <div style={styles.loadingSpinner}>⏳</div>
            <h3 style={styles.loadingTitle}>Analizando radiografía...</h3>
            <p style={styles.loadingText}>Detectando fracturas con IA</p>
            <div style={styles.progressBar}>
              <div style={styles.progressFill}></div>
            </div>
          </div>
        ) : results ? (
          // Resultados de detección
          <div style={styles.resultsContent}>
            {/* Resumen principal */}
            <div style={styles.summaryCard}>
              <div style={styles.summaryHeader}>
                <span style={styles.summaryIcon}>📊</span>
                <span style={styles.summaryTitle}>Resumen</span>
              </div>
              <div style={styles.summaryStats}>
                <div style={styles.statItem}>
                  <span style={styles.statNumber}>3</span>
                  <span style={styles.statLabel}>Detecciones</span>
                </div>
                <div style={styles.statItem}>
                  <span style={styles.statNumber}>82%</span>
                  <span style={styles.statLabel}>Confianza</span>
                </div>
              </div>
            </div>

            {/* Detección principal */}
            {results.success && (
              <div style={styles.detectionCard}>
                <div style={styles.detectionHeader}>
                  <div style={styles.detectionIcon}>🦴</div>
                  <div>
                    <h3 style={styles.detectionTitle}>{results.nombre_hueso}</h3>
                    <span style={styles.detectionType}>SEVERO</span>
                  </div>
                  <button style={styles.viewButton}>👁️</button>
                </div>
                <div style={styles.confidenceBar}>
                  <span style={styles.confidenceLabel}>Confianza</span>
                  <div style={styles.confidenceProgress}>
                    <div 
                      style={{
                        ...styles.confidenceProgressFill,
                        width: `${results.confianza}%`
                      }}
                    ></div>
                  </div>
                  <span style={styles.confidenceValue}>{results.confianza}%</span>
                </div>
              </div>
            )}

            {/* Resumen diagnóstico */}
            <div style={styles.diagnosticCard}>
              <div style={styles.diagnosticHeader}>
                <span style={styles.diagnosticIcon}>📈</span>
                <span style={styles.diagnosticTitle}>Resumen Diagnóstico</span>
              </div>
              <div style={styles.diagnosticList}>
                <div style={styles.diagnosticItem}>
                  <span style={styles.diagnosticLabel}>Fracturas severas:</span>
                  <span style={styles.diagnosticValue}>1</span>
                </div>
                <div style={styles.diagnosticItem}>
                  <span style={styles.diagnosticLabel}>Fracturas moderadas:</span>
                  <span style={styles.diagnosticValue}>1</span>
                </div>
                <div style={styles.diagnosticItem}>
                  <span style={styles.diagnosticLabel}>Fracturas leves:</span>
                  <span style={styles.diagnosticValue}>1</span>
                </div>
              </div>
            </div>

            {/* Botón generar reporte */}
            <button style={styles.reportButton}>
              <span>📄</span>
              Generar Reporte Completo
            </button>

            {/* Información técnica (colapsible) */}
            <details style={styles.technicalDetails}>
              <summary style={styles.technicalSummary}>
                Información Técnica
              </summary>
              <div style={styles.technicalContent}>
                <div style={styles.technicalItem}>
                  <span style={styles.technicalLabel}>Modelo:</span>
                  <span style={styles.technicalValue}>YOLOv8-FractureDetection</span>
                </div>
                <div style={styles.technicalItem}>
                  <span style={styles.technicalLabel}>Tiempo de análisis:</span>
                  <span style={styles.technicalValue}>2.3s</span>
                </div>
                <div style={styles.technicalItem}>
                  <span style={styles.technicalLabel}>Resolución:</span>
                  <span style={styles.technicalValue}>1024x768</span>
                </div>
              </div>
            </details>
          </div>
        ) : (
          // Estado inicial
          <div style={styles.emptyState}>
            <div style={styles.emptyIcon}>🔬</div>
            <h3 style={styles.emptyTitle}>Sin análisis</h3>
            <p style={styles.emptyText}>
              Carga una radiografía y presiona "Detectar Fracturas" para comenzar el análisis.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

const styles = {
  container: {
    width: '40%',
    height: '100%',
    backgroundColor: darkTheme.colors.panel,
    borderLeft: `1px solid ${darkTheme.colors.panelBorder}`,
    display: 'flex',
    flexDirection: 'column',
  } as React.CSSProperties,

  header: {
    padding: '16px',
    borderBottom: `1px solid ${darkTheme.colors.panelBorder}`,
    backgroundColor: darkTheme.colors.panelHeader,
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
    flexShrink: 0,
  } as React.CSSProperties,

  headerIcon: {
    fontSize: '20px',
  } as React.CSSProperties,

  headerTitle: {
    flex: 1,
    margin: 0,
    fontSize: '16px',
    fontWeight: 'bold',
    color: darkTheme.colors.textPrimary,
  } as React.CSSProperties,

  downloadButton: {
    backgroundColor: 'transparent',
    border: 'none',
    color: darkTheme.colors.textSecondary,
    cursor: 'pointer',
    fontSize: '16px',
    padding: '4px',
    borderRadius: '4px',
  } as React.CSSProperties,

  content: {
    flex: 1,
    overflow: 'auto',
    padding: '16px',
  } as React.CSSProperties,

  // Estados
  loadingState: {
    textAlign: 'center',
    padding: '32px 16px',
  } as React.CSSProperties,

  loadingSpinner: {
    fontSize: '48px',
    marginBottom: '16px',
    display: 'block',
  } as React.CSSProperties,

  loadingTitle: {
    color: darkTheme.colors.textPrimary,
    margin: '0 0 8px 0',
    fontSize: '18px',
  } as React.CSSProperties,

  loadingText: {
    color: darkTheme.colors.textSecondary,
    margin: '0 0 24px 0',
  } as React.CSSProperties,

  progressBar: {
    width: '100%',
    height: '4px',
    backgroundColor: darkTheme.colors.buttonBg,
    borderRadius: '2px',
    overflow: 'hidden',
  } as React.CSSProperties,

  progressFill: {
    height: '100%',
    backgroundColor: darkTheme.colors.primary,
    width: '60%',
    animation: 'indeterminate 2s infinite linear',
  } as React.CSSProperties,

  emptyState: {
    textAlign: 'center',
    padding: '64px 16px',
  } as React.CSSProperties,

  emptyIcon: {
    fontSize: '64px',
    marginBottom: '16px',
    display: 'block',
    opacity: 0.5,
  } as React.CSSProperties,

  emptyTitle: {
    color: darkTheme.colors.textSecondary,
    margin: '0 0 8px 0',
    fontSize: '18px',
  } as React.CSSProperties,

  emptyText: {
    color: darkTheme.colors.textMuted,
    margin: 0,
    lineHeight: 1.5,
  } as React.CSSProperties,

  // Resultados
  resultsContent: {
    display: 'flex',
    flexDirection: 'column',
    gap: '16px',
  } as React.CSSProperties,

  summaryCard: {
    backgroundColor: darkTheme.colors.backgroundSecondary,
    border: `1px solid ${darkTheme.colors.panelBorder}`,
    borderRadius: darkTheme.sizes.borderRadius,
    padding: '16px',
  } as React.CSSProperties,

  summaryHeader: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    marginBottom: '12px',
  } as React.CSSProperties,

  summaryIcon: {
    fontSize: '16px',
  } as React.CSSProperties,

  summaryTitle: {
    fontSize: '14px',
    fontWeight: 'bold',
    color: darkTheme.colors.textPrimary,
  } as React.CSSProperties,

  summaryStats: {
    display: 'flex',
    gap: '24px',
  } as React.CSSProperties,

  statItem: {
    textAlign: 'center',
  } as React.CSSProperties,

  statNumber: {
    display: 'block',
    fontSize: '24px',
    fontWeight: 'bold',
    color: darkTheme.colors.primary,
  } as React.CSSProperties,

  statNumber: {
    display: 'block',
    fontSize: '24px',
    fontWeight: 'bold',
    color: darkTheme.colors.primary,
  } as React.CSSProperties,

  statLabel: {
    fontSize: '12px',
    color: darkTheme.colors.textSecondary,
  } as React.CSSProperties,

  detectionCard: {
    backgroundColor: darkTheme.colors.backgroundSecondary,
    border: `1px solid ${darkTheme.colors.success}`,
    borderRadius: darkTheme.sizes.borderRadius,
    padding: '16px',
  } as React.CSSProperties,

  detectionHeader: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
    marginBottom: '12px',
  } as React.CSSProperties,

  detectionIcon: {
    fontSize: '24px',
  } as React.CSSProperties,

  detectionTitle: {
    margin: 0,
    fontSize: '16px',
    color: darkTheme.colors.textPrimary,
  } as React.CSSProperties,

  detectionType: {
    fontSize: '12px',
    backgroundColor: darkTheme.colors.error,
    color: 'white',
    padding: '2px 8px',
    borderRadius: '4px',
    fontWeight: 'bold',
  } as React.CSSProperties,

  viewButton: {
    marginLeft: 'auto',
    backgroundColor: 'transparent',
    border: 'none',
    color: darkTheme.colors.textSecondary,
    cursor: 'pointer',
    fontSize: '16px',
    padding: '4px',
  } as React.CSSProperties,

  confidenceBar: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
  } as React.CSSProperties,

  confidenceLabel: {
    fontSize: '12px',
    color: darkTheme.colors.textSecondary,
    minWidth: '60px',
  } as React.CSSProperties,

  confidenceProgress: {
    flex: 1,
    height: '6px',
    backgroundColor: darkTheme.colors.buttonBg,
    borderRadius: '3px',
    overflow: 'hidden',
  } as React.CSSProperties,

  confidenceProgressFill: {
    height: '100%',
    backgroundColor: darkTheme.colors.success,
    transition: darkTheme.transitions.medium,
  } as React.CSSProperties,

  confidenceValue: {
    fontSize: '12px',
    color: darkTheme.colors.textPrimary,
    fontWeight: 'bold',
    minWidth: '35px',
  } as React.CSSProperties,

  diagnosticCard: {
    backgroundColor: darkTheme.colors.backgroundSecondary,
    border: `1px solid ${darkTheme.colors.panelBorder}`,
    borderRadius: darkTheme.sizes.borderRadius,
    padding: '16px',
  } as React.CSSProperties,

  diagnosticHeader: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    marginBottom: '12px',
  } as React.CSSProperties,

  diagnosticIcon: {
    fontSize: '16px',
  } as React.CSSProperties,

  diagnosticTitle: {
    fontSize: '14px',
    fontWeight: 'bold',
    color: darkTheme.colors.textPrimary,
  } as React.CSSProperties,

  diagnosticList: {
    display: 'flex',
    flexDirection: 'column',
    gap: '8px',
  } as React.CSSProperties,

  diagnosticItem: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
  } as React.CSSProperties,

  diagnosticLabel: {
    fontSize: '14px',
    color: darkTheme.colors.textSecondary,
  } as React.CSSProperties,

  diagnosticValue: {
    fontSize: '14px',
    color: darkTheme.colors.textPrimary,
    fontWeight: 'bold',
  } as React.CSSProperties,

  reportButton: {
    width: '100%',
    backgroundColor: darkTheme.colors.secondary,
    color: 'white',
    border: 'none',
    borderRadius: darkTheme.sizes.borderRadius,
    padding: '12px 16px',
    fontSize: '14px',
    fontWeight: 'bold',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '8px',
    transition: darkTheme.transitions.fast,
  } as React.CSSProperties,

  technicalDetails: {
    border: `1px solid ${darkTheme.colors.panelBorder}`,
    borderRadius: darkTheme.sizes.borderRadius,
    backgroundColor: darkTheme.colors.backgroundSecondary,
  } as React.CSSProperties,

  technicalSummary: {
    padding: '12px 16px',
    cursor: 'pointer',
    fontSize: '14px',
    fontWeight: 'bold',
    color: darkTheme.colors.textPrimary,
    backgroundColor: darkTheme.colors.buttonBg,
    borderRadius: darkTheme.sizes.borderRadius,
    border: 'none',
  } as React.CSSProperties,

  technicalContent: {
    padding: '16px',
    borderTop: `1px solid ${darkTheme.colors.panelBorder}`,
  } as React.CSSProperties,

  technicalItem: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '4px 0',
  } as React.CSSProperties,

  technicalLabel: {
    fontSize: '12px',
    color: darkTheme.colors.textSecondary,
  } as React.CSSProperties,

  technicalValue: {
    fontSize: '12px',
    color: darkTheme.colors.textPrimary,
    fontFamily: 'monospace',
  } as React.CSSProperties,
};

export default ResultsPanel;
