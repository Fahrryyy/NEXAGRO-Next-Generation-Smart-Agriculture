import { useState, useEffect } from 'react';
import type { SensorData, HistoricalDataPoint } from '../types';

const initialSensors: SensorData = {
  pH: 6.0,
  tds: 920,
  temp: 25.5,
  humidity: 68,
  waterLevel: 82,
  rssi: -62,
  espStatus: 'offline',
};

const initialHistory: HistoricalDataPoint[] = [
  { time: '22:00', pH: 6.1, tds: 940, temp: 24.8, waterLevel: 85 },
  { time: '23:00', pH: 6.0, tds: 935, temp: 24.6, waterLevel: 84 },
  { time: '00:00', pH: 5.9, tds: 930, temp: 24.5, waterLevel: 84 },
  { time: '01:00', pH: 5.9, tds: 925, temp: 25.0, waterLevel: 83 },
  { time: '02:00', pH: 6.0, tds: 920, temp: 25.2, waterLevel: 83 },
  { time: '03:00', pH: 6.0, tds: 915, temp: 25.4, waterLevel: 82 },
  { time: '04:00', pH: 6.0, tds: 920, temp: 25.5, waterLevel: 82 },
];

export function useSensorData() {
  const [sensors, setSensors] = useState<SensorData>(initialSensors);
  const [history, setHistory] = useState<HistoricalDataPoint[]>(initialHistory);

  const fetchSensorData = async () => {
    try {
      const res = await fetch('/api/sensor-data');

      if (res.status === 404) {
        setSensors((prev) => ({ ...prev, espStatus: 'offline' }));
        return;
      }

      if (!res.ok) throw new Error(`HTTP ${res.status}`);

      const data = await res.json();

      setSensors({
        pH: data.pH,
        tds: data.tds,
        temp: data.temp,
        humidity: data.humidity,
        waterLevel: data.waterLevel,
        rssi: data.rssi ?? 0,
        espStatus: 'online',
      });

      const timeStr = new Date(data.timestamp).toTimeString().slice(0, 5);
      setHistory((prev) => {
        const next = [...prev.slice(-49)];
        next.push({
          time: timeStr,
          pH: data.pH,
          tds: data.tds,
          temp: data.temp,
          waterLevel: data.waterLevel,
        });
        return next;
      });
    } catch {
      setSensors((prev) => ({ ...prev, espStatus: 'offline' }));
    }
  };

  useEffect(() => {
    fetchSensorData();
    const interval = setInterval(fetchSensorData, 3000);
    return () => clearInterval(interval);
  }, []);

  return {
    sensors,
    setSensors,
    history,
    fetchSensorData,
  };
}