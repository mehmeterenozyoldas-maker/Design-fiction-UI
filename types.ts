export enum ViewMode {
  SURVEILLANCE = 'SURVEILLANCE_FEED',
  BIOMETRIC = 'BIOMETRIC_SCAN',
  TIMELINE = 'EVENT_TIMELINE',
  FORENSIC = 'SCENE_FORENSICS',
  NETWORK = 'SUSPECT_NETWORK'
}

export interface InvestigationMetadata {
  caseId: string;
  timestamp: string;
  location: {
    lat: number;
    lng: number;
    address: string;
  };
  priority: 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';
  officerInCharge: string;
  status: string;
}

export interface Detection {
  id: number;
  x: number;
  y: number;
  r: number;
  confidence: number;
  type: string;
  label?: string;
}

export interface LogEntry {
  id: number;
  timestamp: string;
  level: 'INFO' | 'WARN' | 'ERROR' | 'SUCCESS';
  message: string;
}
