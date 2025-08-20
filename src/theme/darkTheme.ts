// src/theme/darkTheme.ts
export const darkTheme = {
  colors: {
    // Fondo principal
    background: '#0a0a0a',
    backgroundSecondary: '#1a1a1a',
    backgroundTertiary: '#2a2a2a',
    
    // Paneles
    panel: '#1e1e1e',
    panelHeader: '#252525',
    panelBorder: '#333333',
    
    // Texto
    textPrimary: '#ffffff',
    textSecondary: '#b0b0b0',
    textMuted: '#808080',
    
    // Acentos
    primary: '#4fc3f7',
    primaryHover: '#29b6f6',
    secondary: '#66bb6a',
    accent: '#ff7043',
    
    // Estados
    success: '#4caf50',
    warning: '#ff9800',
    error: '#f44336',
    info: '#2196f3',
    
    // Herramientas
    toolbarBg: '#1a1a1a',
    toolbarBorder: '#333333',
    buttonBg: '#2a2a2a',
    buttonHover: '#3a3a3a',
    buttonActive: '#4a4a4a',
    
    // Imagen
    imageBg: '#0f0f0f',
    imageGrid: '#1a1a1a',
    boundingBox: '#4fc3f7',
    cropOverlay: 'rgba(0, 0, 0, 0.5)',
  },
  
  sizes: {
    headerHeight: '60px',
    toolbarHeight: '48px',
    panelGap: '16px',
    borderRadius: '8px',
    borderRadiusLarge: '12px',
  },
  
  shadows: {
    small: '0 2px 4px rgba(0, 0, 0, 0.3)',
    medium: '0 4px 8px rgba(0, 0, 0, 0.4)',
    large: '0 8px 16px rgba(0, 0, 0, 0.5)',
  },
  
  transitions: {
    fast: '0.15s ease',
    medium: '0.25s ease',
    slow: '0.4s ease',
  }
};

export type Theme = typeof darkTheme;