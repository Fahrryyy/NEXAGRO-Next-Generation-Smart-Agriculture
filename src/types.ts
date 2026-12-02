export interface SensorData {
  pH: number;
  tds: number; // PPM
  temp: number; // °C
  humidity: number; // %
  waterLevel: number; // %
  rssi: number; // dBm (WiFi signal)
  espStatus: 'online' | 'offline';
}

export interface ActuatorState {
  pump: boolean;
  phUp: boolean;
  phDown: boolean;
  nutrient: boolean;
  lights: boolean;
}

export interface SystemLog {
  id: string;
  timestamp: string;
  message: string;
  type: 'info' | 'success' | 'warning' | 'error';
}

export interface HistoricalDataPoint {
  time: string;
  pH: number;
  tds: number;
  temp: number;
  waterLevel: number;
}

export interface AdvisorResponse {
  analysis: string;
  status: 'optimal' | 'warning' | 'danger';
  recommendations: string[];
}
