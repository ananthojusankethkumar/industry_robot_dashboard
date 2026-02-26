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

const scenarios: Omit<RobotState, 'control'>[] = [
  // Scenario 1: All Clear
  {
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
  },
  // Scenario 2: High Temperature & Person Detected
  {
    system_status: 'Online',
    sensor_data: {
      temperature: 48,
      humidity: 60,
      gas_alert: false,
      obstacle_distance: 120,
    },
    vision_ai: {
      alert_image_url: '',
      fire_detected: false,
      person_detected: true,
    },
  },
  // Scenario 3: Gas Hazard
  {
    system_status: 'Online',
    sensor_data: {
      temperature: 35,
      humidity: 58,
      gas_alert: true,
      obstacle_distance: 300,
    },
    vision_ai: {
      alert_image_url: '',
      fire_detected: false,
      person_detected: false,
    },
  },
  // Scenario 4: Critical Fire Incident
  {
    system_status: 'Online',
    sensor_data: {
      temperature: 75,
      humidity: 40,
      gas_alert: true,
      obstacle_distance: 50,
    },
    vision_ai: {
      alert_image_url: '',
      fire_detected: true,
      person_detected: true,
    },
  },
  // Scenario 5: System Offline
  {
    system_status: 'Offline',
    sensor_data: {
      temperature: 20,
      humidity: 50,
      gas_alert: false,
      obstacle_distance: 0,
    },
    vision_ai: {
      alert_image_url: '',
      fire_detected: false,
      person_detected: false,
    },
  },
];

export default function DashboardPage() {
  const [robotState, setRobotState] = useState<RobotState>({
    ...scenarios[0],
    control: { robot_mode: 'patrol' },
  });
  
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  useEffect(() => {
    if (!isMounted) return;
    
    let scenarioIndex = 0;
    const intervalId = setInterval(() => {
      scenarioIndex = (scenarioIndex + 1) % scenarios.length;
      setRobotState(prevState => ({
        ...scenarios[scenarioIndex],
        control: {
          robot_mode: scenarios[scenarioIndex].system_status === 'Offline' ? 'stop' : prevState.control.robot_mode,
        },
      }));
    }, 8000); // Cycle through scenarios every 8 seconds

    return () => clearInterval(intervalId);
  }, [isMounted]);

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
