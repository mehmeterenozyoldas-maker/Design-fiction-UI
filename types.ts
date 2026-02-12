export enum ViewMode {
  RAW = 'RAW_BAND_10',
  RGB = 'RGB_COMPOSITE',
  PCA = 'PCA_TRANSFORM',
  EDGE = 'EDGE_DETECTION',
  OBJECT = 'OBJECT_ANALYSIS'
}

export interface SatelliteMetadata {
  id: string;
  timestamp: string;
  coordinates: {
    lat: number;
    lng: number;
  };
  cloudCover: number;
  sunElevation: number;
  resolution: string;
}

export interface Detection {
  id: number;
  x: number;
  y: number;
  r: number;
  confidence: number;
  type: string;
}

export interface LogEntry {
  id: number;
  timestamp: string;
  level: 'INFO' | 'WARN' | 'ERROR' | 'SUCCESS';
  message: string;
}