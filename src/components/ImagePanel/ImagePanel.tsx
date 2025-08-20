// src/components/ImagePanel/ImagePanel.tsx
import React, { useState, useRef } from 'react';
import { darkTheme } from '../../theme/darkTheme';
import ToolsContainer from '../Tools/ToolsContainer';
import ImageBoxes, { type BoundingBox } from './ImageBoxes';
import ImageInteractions from './ImageInteractions';
import type { CropArea } from '../Tools/CropTool';
import type { PanPosition } from '../Tools/PanTool';
import type { RegionOfInterest } from '../Tools/RegionTool';

// src/components/ImagePanel/ImagePanel.tsx


interface ImagePanelProps {
  onImageSelect: (file: File) => void;
  onAnalyze: () => void;
  onResetAnalysis?: () => void;
  selectedImage?: File;
  isAnalyzing?: boolean;
  boundingBoxes?: BoundingBox[];
  isAnalyzed?: boolean;
}

const ImagePanel: React.FC<ImagePanelProps> = ({ 
  onImageSelect, 
  onAnalyze,
  onResetAnalysis,
  selectedImage,
  isAnalyzing = false,
  boundingBoxes = [],
  isAnalyzed = false
}) => {
  // Estados de imagen
  const [isDragOver, setIsDragOver] = useState(false);
  const [zoom, setZoom] = useState(1);
  const [panPosition, setPanPosition] = useState<PanPosition>({ x: 0, y: 0 });
  const [imageSrc, setImageSrc] = useState<string>('');
  
  // Estados de herramientas
  const [activeTool, setActiveTool] = useState<ActiveTool>('select');
  const [cropArea, setCropArea] = useState<CropArea | null>(null);
  const [regions, setRegions] = useState<RegionOfInterest[]>([]);
  const [userBoundingBoxes, setUserBoundingBoxes] = useState<BoundingBox[]>([]);
  
  // Refs
  const imageRef = useRef<HTMLImageElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  // Handlers de archivo
  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
    
    const files = e.dataTransfer.files;
    if (files.length > 0 && files[0].type.startsWith('image/')) {
      handleNewImage(files[0]);
    }
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      handleNewImage(file);
    }
  };

  const handleNewImage = (file: File) => {
    // Reset all states when new image is loaded
    setZoom(1);
    setPanPosition({ x: 0, y: 0 });
    setCropArea(null);
    setRegions([]);
    setUserBoundingBoxes([]);
    setActiveTool('select'); // Reset tool
    
    // Create image URL for display
    const url = URL.createObjectURL(file);
    setImageSrc(url);
    
    // Notify parent
    onImageSelect(file);
  };

  // Handlers de zoom
  const handleZoomChange = (newZoom: number) => {
    setZoom(newZoom);
  };

  // Handlers de pan
  const handlePanPositionChange = (position: PanPosition) => {
    setPanPosition(position);
  };

  // Handlers de crop
  const handleCropAreaChange = (area: CropArea | null) => {
    setCropArea(area);
  };

  const handleApplyCrop = () => {
    if (cropArea && imageRef.current) {
      // Aquí implementarías la lógica de aplicar el recorte
      console.log('Aplicando recorte:', cropArea);
      setCropArea(null);
    }
  };

  // Handlers de regiones
  const handleRegionCreate = (region: RegionOfInterest) => {
    setRegions(prev => [...prev, region]);
  };

  const handleRegionUpdate = (id: string, updates: Partial<RegionOfInterest>) => {
    setRegions(prev => prev.map(region => 
      region.id === id ? { ...region, ...updates } : region
    ));
  };

  const handleRegionDelete = (id: string) => {
    setRegions(prev => prev.filter(region => region.id !== id));
  };

  // Handlers de bounding boxes
  const handleBoundingBoxCreate = (box: BoundingBox) => {
    setUserBoundingBoxes(prev => [...prev, box]);
  };

  const handleBoundingBoxUpdate = (id: string, updates: Partial<BoundingBox>) => {
    setUserBoundingBoxes(prev => prev.map(box => 
      box.id === id ? { ...box, ...updates } : box
    ));
  };

  const handleBoundingBoxDelete = (id: string) => {
    setUserBoundingBoxes(prev => prev.filter(box => box.id !== id));
  };

  // Combinar bounding boxes del usuario y de la IA
  const allBoundingBoxes = isAnalyzed ? boundingBoxes : userBoundingBoxes;

  return (
    <div style={styles.container}>
      {/* Toolbar de herramientas */}
      <ToolsContainer
        hasImage={!!selectedImage}
        isAnalyzed={isAnalyzed}
        isAnalyzing={isAnalyzing}
        activeTool={activeTool}
        onToolChange={setActiveTool}
        zoom={zoom}
        onZoomChange={handleZoomChange}
        panPosition={panPosition}
        onPanPositionChange={handlePanPositionChange}
        cropArea={cropArea}
        onCropAreaChange={handleCropAreaChange}
        onApplyCrop={handleApplyCrop}
        regions={regions}
        onRegionCreate={handleRegionCreate}
        onRegionUpdate={handleRegionUpdate}
        onRegionDelete={handleRegionDelete}
        boundingBoxes={userBoundingBoxes}
        onBoundingBoxCreate={handleBoundingBoxCreate}
        onBoundingBoxUpdate={handleBoundingBoxUpdate}
        onBoundingBoxDelete={handleBoundingBoxDelete}
        onAnalyze={onAnalyze}
        onResetAnalysis={onResetAnalysis}
      />

      {/* Área de imagen */}
      <div style={styles.imageArea}>
        {!selectedImage ? (
          // Zona de drag & drop
          <div
            style={{
              ...styles.dropZone,
              ...(isDragOver ? styles.dropZoneActive : {})
            }}
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
          >
            <div style={styles.dropContent}>
              <span style={styles.dropIcon}>📁</span>
              <h3 style={styles.dropTitle}>Arrastra una radiografía aquí</h3>
              <p style={styles.dropText}>o</p>
              <label style={styles.fileButton}>
                Seleccionar archivo
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleFileSelect}
                  style={styles.hiddenInput}
                />
              </label>
              <p style={styles.dropHint}>
                Formatos: JPG, PNG, JPEG, DICOM, BMP, TIFF
              </p>
            </div>
          </div>
        ) : (
          // Visor de imagen avanzado con interacciones
          <ImageInteractions
            activeTool={activeTool}
            zoom={zoom}
            panPosition={panPosition}
            onPanPositionChange={handlePanPositionChange}
            onCropAreaChange={handleCropAreaChange}
            onRegionCreate={handleRegionCreate}
            onBoundingBoxCreate={handleBoundingBoxCreate}
            onZoomChange={handleZoomChange}
            disabled={isAnalyzed}
          >
            <div
              ref={containerRef}
              style={styles.imageViewer}
            >
              <div
                style={{
                  ...styles.imageContainer,
                  transform: `translate(${panPosition.x}px, ${panPosition.y}px) scale(${zoom})`,
                }}
              >
                <img
                  ref={imageRef}
                  src={imageSrc}
                  alt="Radiografía"
                  style={styles.image}
                  draggable={false}
                  onLoad={() => {
                    // Ajustar zoom inicial para mostrar imagen completa
                    if (imageRef.current && containerRef.current) {
                      const imgRect = imageRef.current.getBoundingClientRect();
                      const containerRect = containerRef.current.getBoundingClientRect();
                      
                      const scaleX = containerRect.width / imgRect.width;
                      const scaleY = containerRect.height / imgRect.height;
                      const initialScale = Math.min(scaleX, scaleY, 1); // No hacer zoom in inicialmente
                      
                      setZoom(initialScale);
                    }
                  }}
                />

                {/* Overlay de bounding boxes */}
                {allBoundingBoxes.length > 0 && (
                  <ImageBoxes
                    boundingBoxes={allBoundingBoxes}
                    imageElement={imageRef.current}
                  />
                )}
              </div>

              {/* Overlay de área de recorte */}
              {cropArea && cropArea.width > 0 && cropArea.height > 0 && (
                <div
                  style={{
                    ...styles.cropOverlay,
                    left: `${cropArea.x}px`,
                    top: `${cropArea.y}px`,
                    width: `${cropArea.width}px`,
                    height: `${cropArea.height}px`,
                  }}
                >
                  <div style={styles.cropLabel}>Área de recorte</div>
                </div>
              )}

              {/* Overlay de regiones de interés */}
              {regions.map((region) => (
                <div
                  key={region.id}
                  style={{
                    ...styles.regionOverlay,
                    left: `${region.x}px`,
                    top: `${region.y}px`,
                    width: `${region.width}px`,
                    height: `${region.height}px`,
                  }}
                >
                  <div style={styles.regionLabel}>
                    {region.label || 'Región de interés'}
                  </div>
                </div>
              ))}
            </div>
          </ImageInteractions>
        )}
      </div>
    </div>
  );
};

const styles = {
  container: {
    width: '70%', // Como dijiste que te gusta en 70%
    height: '100%',
    backgroundColor: darkTheme.colors.panel,
    display: 'flex',
    flexDirection: 'column',
    overflow: 'hidden',
  } as React.CSSProperties,

  imageArea: {
    flex: 1,
    backgroundColor: darkTheme.colors.imageBg,
    position: 'relative',
    overflow: 'hidden',
  } as React.CSSProperties,

  dropZone: {
    width: 'calc(100% - 24px)',
    height: 'calc(100% - 24px)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    border: `2px dashed ${darkTheme.colors.panelBorder}`,
    borderRadius: darkTheme.sizes.borderRadiusLarge,
    margin: '12px',
    transition: darkTheme.transitions.medium,
  } as React.CSSProperties,

  dropZoneActive: {
    borderColor: darkTheme.colors.primary,
    backgroundColor: 'rgba(79, 195, 247, 0.1)',
  } as React.CSSProperties,

  dropContent: {
    textAlign: 'center',
    color: darkTheme.colors.textSecondary,
  } as React.CSSProperties,

  dropIcon: {
    fontSize: '64px',
    display: 'block',
    marginBottom: '20px',
  } as React.CSSProperties,

  dropTitle: {
    fontSize: '20px',
    margin: '0 0 10px 0',
    color: darkTheme.colors.textPrimary,
  } as React.CSSProperties,

  dropText: {
    margin: '10px 0',
    fontSize: '16px',
  } as React.CSSProperties,

  fileButton: {
    display: 'inline-block',
    backgroundColor: darkTheme.colors.primary,
    color: 'white',
    padding: '14px 28px',
    borderRadius: darkTheme.sizes.borderRadius,
    cursor: 'pointer',
    transition: darkTheme.transitions.fast,
    margin: '10px 0',
    fontSize: '16px',
    fontWeight: 'bold',
  } as React.CSSProperties,

  hiddenInput: {
    display: 'none',
  } as React.CSSProperties,

  dropHint: {
    fontSize: '14px',
    margin: '20px 0 0 0',
    color: darkTheme.colors.textMuted,
  } as React.CSSProperties,

  imageViewer: {
    width: '100%',
    height: '100%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
    overflow: 'hidden',
  } as React.CSSProperties,

  imageContainer: {
    position: 'relative',
    transition: 'transform 0.1s ease-out',
    transformOrigin: 'center center',
  } as React.CSSProperties,

  image: {
    display: 'block',
    maxWidth: 'none',
    maxHeight: 'none',
    userSelect: 'none',
    pointerEvents: 'none',
  } as React.CSSProperties,

  cropOverlay: {
    position: 'absolute',
    border: '2px dashed #ff7043',
    backgroundColor: 'rgba(255, 112, 67, 0.1)',
    pointerEvents: 'none',
    zIndex: 20,
  } as React.CSSProperties,

  cropLabel: {
    position: 'absolute',
    top: '-22px',
    left: '0',
    backgroundColor: '#ff7043',
    color: 'white',
    padding: '2px 8px',
    borderRadius: '3px',
    fontSize: '11px',
    fontWeight: 'bold',
    whiteSpace: 'nowrap',
  } as React.CSSProperties,

  regionOverlay: {
    position: 'absolute',
    border: '2px dashed #66bb6a',
    backgroundColor: 'rgba(102, 187, 106, 0.1)',
    pointerEvents: 'none',
    zIndex: 20,
  } as React.CSSProperties,

  regionLabel: {
    position: 'absolute',
    top: '-22px',
    left: '0',
    backgroundColor: '#66bb6a',
    color: 'white',
    padding: '2px 8px',
    borderRadius: '3px',
    fontSize: '11px',
    fontWeight: 'bold',
    whiteSpace: 'nowrap',
  } as React.CSSProperties,
};

export default ImagePanel;