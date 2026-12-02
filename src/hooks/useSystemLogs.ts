import { useState, useRef, useEffect } from 'react';
import type { SystemLog } from '../types';

export function useSystemLogs() {
  const [logs, setLogs] = useState<SystemLog[]>([
    {
      id: '1',
      timestamp: '04:15:02',
      message: 'Sistem monitoring HydroLogic online. Menghubungkan ke gateway...',
      type: 'success',
    },
    {
      id: '2',
      timestamp: '04:15:05',
      message: 'Koneksi nirkabel ESP32 berhasil dibangun dengan sinyal kuat (-62dBm).',
      type: 'info',
    },
    {
      id: '3',
      timestamp: '04:15:07',
      message: 'Membaca sensor analog probe pH, TDS, dan DHT22... Status optimal.',
      type: 'info',
    },
  ]);

  const logsEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    logsEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [logs]);

  const addLog = (message: string, type: 'info' | 'success' | 'warning' | 'error') => {
    const timeStr = new Date().toTimeString().split(' ')[0];
    setLogs((prev) => [
      ...prev,
      {
        id: Math.random().toString(),
        timestamp: timeStr,
        message,
        type,
      },
    ]);
  };

  return { logs, addLog, logsEndRef };
}