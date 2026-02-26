'use client';

import { useState, useEffect, useRef } from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import type { RobotState } from '@/lib/types';
import {
  contextualIncidentReports,
  type ContextualIncidentReportsOutput,
} from '@/ai/flows/contextual-incident-reports';
import { AlertTriangle, ListChecks } from 'lucide-react';
import { Skeleton } from '@/components/ui/skeleton';

interface ContextualAlertProps {
  robotState: RobotState;
  systemStatus: 'Online' | 'Offline';
}

export function ContextualAlert({ robotState, systemStatus }: ContextualAlertProps) {
  const [report, setReport] = useState<ContextualIncidentReportsOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const prevIncidentSignature = useRef<string>();

  const { sensor_data, vision_ai } = robotState;
  
  const isIncident =
    systemStatus === 'Online' && (sensor_data.gas_alert || vision_ai.fire_detected || sensor_data.temperature > 50);

  useEffect(() => {
    // A stable signature of the incident state to avoid re-fetching on every data change.
    const incidentSignature = JSON.stringify({
      gas: sensor_data.gas_alert,
      fire: vision_ai.fire_detected,
      temp: sensor_data.temperature > 50,
    });

    if (isIncident && incidentSignature !== prevIncidentSignature.current) {
      const generateReport = async () => {
        setIsLoading(true);
        setReport(null);
        try {
          const result = await contextualIncidentReports({
            temperature: sensor_data.temperature,
            humidity: sensor_data.humidity,
            gasAlert: sensor_data.gas_alert,
            obstacleDistance: sensor_data.obstacle_distance,
            alertImageUrl: vision_ai.alert_image_url || '',
            fireDetected: vision_ai.fire_detected,
            personDetected: vision_ai.person_detected,
          });
          setReport(result);
        } catch (error) {
          console.error('Failed to generate contextual report:', error);
        } finally {
          setIsLoading(false);
        }
      };
      generateReport();
    } else if (!isIncident) {
      setReport(null);
      setIsLoading(false);
    }
    
    prevIncidentSignature.current = incidentSignature;
  }, [isIncident, sensor_data, vision_ai]);

  if (!isIncident && !isLoading) {
    return null;
  }

  return (
    <Card className="border-primary/50 bg-primary/5 transition-all">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-primary">
          <AlertTriangle className="animate-pulse" />
          AI Incident Analysis
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {isLoading && (
          <div className="space-y-4">
            <div>
              <Skeleton className="mb-2 h-4 w-1/4" />
              <Skeleton className="h-6 w-full" />
              <Skeleton className="mt-1 h-6 w-3/4" />
            </div>
            <div>
              <Skeleton className="mb-2 h-4 w-1/3" />
              <Skeleton className="mb-1 h-5 w-full" />
              <Skeleton className="mb-1 h-5 w-full" />
              <Skeleton className="h-5 w-2/3" />
            </div>
          </div>
        )}
        {report && (
          <>
            <div>
              <h4 className="font-semibold">Summary</h4>
              <p className="text-muted-foreground">{report.summary}</p>
            </div>
            <div>
              <h4 className="mb-2 flex items-center gap-2 font-semibold">
                <ListChecks />
                Suggested Actions
              </h4>
              <ul className="list-inside list-disc space-y-1 text-muted-foreground">
                {report.suggestedActions.map((action, i) => (
                  <li key={i}>{action}</li>
                ))}
              </ul>
            </div>
          </>
        )}
      </CardContent>
    </Card>
  );
}
