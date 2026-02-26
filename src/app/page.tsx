'use client';

import { useState, useEffect } from 'react';
import type { RobotState } from '@/lib/types';
import {
  Header,
  TelemetryGrid,
  VisionFeed,
  CommandCenter,
  ContextualAlert,
} from '@/components/dashboard';

export default function DashboardPage() {
  const [robotState, setRobotState] = useState<RobotState>({
    system_status: 'Online',
    sensor_data: {
      temperature: 32,
      humidity: 55,
      gas_alert: false,
      obstacle_distance: 250,
    },
    vision_ai: {
      alert_image_url: '',
      fire_detected: false,
      person_detected: false,
    },
    control: { robot_mode: 'patrol' },
  });
  
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  const handleModeChange = (mode: RobotState['control']['robot_mode']) => {
    setRobotState(prevState => ({
      ...prevState,
      control: {
        robot_mode: mode,
      },
    }));
  };
  
  if (!isMounted) {
    return null; // or a loading skeleton for the whole page
  }

  return (
    <div className="flex min-h-screen w-full flex-col bg-background">
      <Header status={robotState.system_status} />
      <main className="flex-1 p-4 md:p-6 lg:p-8">
        <div className="mx-auto grid max-w-7xl gap-6 lg:grid-cols-5">
          <div className="lg:col-span-3">
            <div className="space-y-6">
              <VisionFeed data={robotState.vision_ai} />
              <ContextualAlert robotState={robotState} />
            </div>
          </div>
          <div className="lg:col-span-2">
            <div className="space-y-6">
              <TelemetryGrid data={robotState.sensor_data} />
              <CommandCenter
                mode={robotState.control.robot_mode}
                onModeChange={handleModeChange}
                isOnline={robotState.system_status === 'Online'}
              />
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
