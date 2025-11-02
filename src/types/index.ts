export type Role = 'Admin' | 'Analyst' | 'Viewer';

export type User = {
  id: string;
  name: string;
  email: string;
  role: Role;
  avatar: string;
};

export type ThreatType = 'DoS' | 'Probe' | 'R2L' | 'U2R' | 'Malware' | 'SQL Injection';
export type LogStatus = 'Normal' | 'Threat' | 'Blocked';

export type GeoLocation = {
  name: string;
  lat: number;
  lon: number;
};

export type LogEntry = {
  id: string;
  timestamp: string;
  ip: string;
  geo: GeoLocation;
  message: string;
  status: LogStatus;
  threatType?: ThreatType;
};
