import { Thermometer, Droplets, Wind, MoveHorizontal } from 'lucide-react';
import { TelemetryCard } from './telemetry-card';
import type { SensorData } from '@/lib/types';

export function TelemetryGrid({ data, isOnline }: { data: SensorData; isOnline: boolean }) {
  const isTempHigh = data.temperature > 45;

  return (
    <div className="grid grid-cols-2 gap-6">
      <TelemetryCard
        title="Temperature"
        icon={<Thermometer className="h-4 w-4 text-muted-foreground" />}
      >
        <div
          className={`text-2xl font-bold ${
            isOnline && isTempHigh ? 'text-destructive' : 'text-primary'
          }`}
        >
          {isOnline ? `${data.temperature.toFixed(1)}°C` : 'N/A'}
        </div>
        <p className="text-xs text-muted-foreground">
          {isOnline ? (isTempHigh ? 'High temperature alert' : 'Within normal range') : 'Offline'}
        </p>
      </TelemetryCard>

      <TelemetryCard
        title="Humidity"
        icon={<Droplets className="h-4 w-4 text-muted-foreground" />}
      >
        <div className="text-2xl font-bold text-primary">
            {isOnline ? `${data.humidity.toFixed(0)}%` : 'N/A'}
        </div>
        <p className="text-xs text-muted-foreground">{isOnline ? 'Ambient humidity level' : 'Offline'}</p>
      </TelemetryCard>

      <TelemetryCard
        title="Gas/Smoke Alert"
        icon={<Wind className="h-4 w-4 text-muted-foreground" />}
      >
        <div className="flex items-center gap-2">
          {isOnline && data.gas_alert && (
            <div className="relative flex h-3 w-3">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-destructive opacity-75"></span>
              <span className="relative inline-flex h-3 w-3 rounded-full bg-destructive"></span>
            </div>
          )}
          <div
            className={`text-2xl font-bold ${
              isOnline && data.gas_alert ? 'text-destructive' : 'text-accent'
            }`}
          >
            {isOnline ? (data.gas_alert ? 'HAZARD' : 'Safe') : 'N/A'}
          </div>
        </div>
        <p className="text-xs text-muted-foreground">
          {isOnline ? (data.gas_alert ? 'Potential gas leak detected' : 'Atmosphere is clear') : 'Offline'}
        </p>
      </TelemetryCard>

      <TelemetryCard
        title="Proximity"
        icon={<MoveHorizontal className="h-4 w-4 text-muted-foreground" />}
      >
        <div className="text-2xl font-bold text-primary">
            {isOnline ? `${data.obstacle_distance} cm` : 'N/A'}
        </div>
        <p className="text-xs text-muted-foreground">{isOnline ? 'Distance to nearest obstacle' : 'Offline'}</p>
      </TelemetryCard>
    </div>
  );
}
