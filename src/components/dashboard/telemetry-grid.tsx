import { Thermometer, Droplets, Wind, MoveHorizontal } from 'lucide-react';
import { TelemetryCard } from './telemetry-card';
import type { SensorData } from '@/lib/types';

export function TelemetryGrid({ data }: { data: SensorData }) {
  const isTempHigh = data.temperature > 45;

  return (
    <div className="grid grid-cols-2 gap-6">
      <TelemetryCard
        title="Temperature"
        icon={<Thermometer className="h-4 w-4 text-muted-foreground" />}
      >
        <div
          className={`text-2xl font-bold ${
            isTempHigh ? 'text-destructive' : 'text-primary'
          }`}
        >
          {data.temperature.toFixed(1)}°C
        </div>
        <p className="text-xs text-muted-foreground">
          {isTempHigh ? 'High temperature alert' : 'Within normal range'}
        </p>
      </TelemetryCard>

      <TelemetryCard
        title="Humidity"
        icon={<Droplets className="h-4 w-4 text-muted-foreground" />}
      >
        <div className="text-2xl font-bold text-primary">{data.humidity.toFixed(0)}%</div>
        <p className="text-xs text-muted-foreground">Ambient humidity level</p>
      </TelemetryCard>

      <TelemetryCard
        title="Gas/Smoke Alert"
        icon={<Wind className="h-4 w-4 text-muted-foreground" />}
      >
        <div className="flex items-center gap-2">
          {data.gas_alert && (
            <div className="relative flex h-3 w-3">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-destructive opacity-75"></span>
              <span className="relative inline-flex h-3 w-3 rounded-full bg-destructive"></span>
            </div>
          )}
          <div
            className={`text-2xl font-bold ${
              data.gas_alert ? 'text-destructive' : 'text-accent'
            }`}
          >
            {data.gas_alert ? 'HAZARD' : 'Safe'}
          </div>
        </div>
        <p className="text-xs text-muted-foreground">
          {data.gas_alert ? 'Potential gas leak detected' : 'Atmosphere is clear'}
        </p>
      </TelemetryCard>

      <TelemetryCard
        title="Proximity"
        icon={<MoveHorizontal className="h-4 w-4 text-muted-foreground" />}
      >
        <div className="text-2xl font-bold text-primary">{data.obstacle_distance} cm</div>
        <p className="text-xs text-muted-foreground">Distance to nearest obstacle</p>
      </TelemetryCard>
    </div>
  );
}
