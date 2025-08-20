// src/components/Layout/MainLayout.tsx
import React from 'react';
import { darkTheme } from '../../theme/darkTheme';

interface MainLayoutProps {
  children: React.ReactNode;
}

const MainLayout: React.FC<MainLayoutProps> = ({ children }) => {
  return (
    <div style={styles.container}>
      <header style={styles.header}>
        <div style={styles.headerContent}>
          <div style={styles.logoSection}>
            <span style={styles.logoIcon}>🦴</span>
            <span style={styles.logoText}>FRACTOS.IA</span>
          </div>
          
          <div style={styles.centerSection}>
            <span style={styles.identification}>IDENTIFICACIÓN: No especificado</span>
            <span style={styles.animalType}>Perro</span>
          </div>
          
          <div style={styles.rightSection}>
            <button style={styles.editButton}>✏️</button>
          </div>
        </div>
      </header>
      
      <main style={styles.main}>
        {children}
      </main>
    </div>
  );
};

const styles = {
  container: {
    width: '100vw',
    height: '100vh',
    backgroundColor: darkTheme.colors.background,
    color: darkTheme.colors.textPrimary,
    fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
    overflow: 'hidden',
  } as React.CSSProperties,
  
  // HEADER MÁS COMPACTO
  header: {
    height: '48px', // Reducido de 60px a 48px
    backgroundColor: darkTheme.colors.panelHeader,
    borderBottom: `1px solid ${darkTheme.colors.panelBorder}`,
    display: 'flex',
    alignItems: 'center',
    padding: '0 16px',
    boxShadow: darkTheme.shadows.small,
    flexShrink: 0,
  } as React.CSSProperties,
  
  headerContent: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    width: '100%',
  } as React.CSSProperties,
  
  logoSection: {
    display: 'flex',
    alignItems: 'center',
    gap: '6px',
    flexShrink: 0,
  } as React.CSSProperties,
  
  logoIcon: {
    fontSize: '20px', // Reducido de 24px
  } as React.CSSProperties,
  
  logoText: {
    fontSize: '16px', // Reducido de 18px
    fontWeight: 'bold',
    color: darkTheme.colors.primary,
  } as React.CSSProperties,
  
  centerSection: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
    flex: 1,
    justifyContent: 'center',
  } as React.CSSProperties,
  
  identification: {
    fontSize: '12px', // Reducido de 14px
    color: darkTheme.colors.textSecondary,
  } as React.CSSProperties,
  
  animalType: {
    fontSize: '12px', // Reducido de 14px
    color: darkTheme.colors.textPrimary,
    backgroundColor: darkTheme.colors.buttonBg,
    padding: '3px 8px', // Reducido padding
    borderRadius: '4px',
  } as React.CSSProperties,
  
  rightSection: {
    flexShrink: 0,
  } as React.CSSProperties,
  
  editButton: {
    backgroundColor: 'transparent',
    border: 'none',
    color: darkTheme.colors.textSecondary,
    cursor: 'pointer',
    fontSize: '14px', // Reducido de 16px
    padding: '3px',
    borderRadius: '3px',
    transition: darkTheme.transitions.fast,
  } as React.CSSProperties,
  
  main: {
    height: 'calc(100vh - 48px)', // Actualizado para el nuevo header
    display: 'flex',
    overflow: 'hidden',
  } as React.CSSProperties,
};

export default MainLayout;