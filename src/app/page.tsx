'use client';

import { useEffect, useMemo } from 'react';
import type { RobotState, RobotMode, FirestoreRobotState } from '@/lib/types';
import {
  Header,
  TelemetryGrid,
  VisionFeed,
  CommandCenter,
  ContextualAlert,
} from '@/components/dashboard';
import { useFirebase, useDoc, useMemoFirebase, initiateAnonymousSignIn, updateDocumentNonBlocking } from '@/firebase';
import { doc } from 'firebase/firestore';
import { Skeleton } from '@/components/ui/skeleton';

const FullPageSkeleton = () => (
  <div className="flex min-h-screen w-full flex-col bg-background">
      <Header status="Offline" />
      <main className="flex-1 p-4 md:p-6 lg:p-8">
        <div className="mx-auto grid max-w-7xl gap-6 lg:grid-cols-5">
          <div className="lg:col-span-3">
            <div className="space-y-6">
              <Skeleton className="aspect-[4/3] w-full rounded-lg" />
              <Skeleton className="h-40 w-full rounded-lg" />
            </div>
          </div>
          <div className="lg:col-span-2">
            <div className="space-y-6">
              <Skeleton className="h-64 w-full rounded-lg" />
              <Skeleton className="h-60 w-full rounded-lg" />
            </div>
          </div>
        </div>
      </main>
    </div>
);


export default function DashboardPage() {
  const { firestore, auth, user, isUserLoading } = useFirebase();

  useEffect(() => {
    if (!isUserLoading && !user && auth) {
      initiateAnonymousSignIn(auth);
    }
  }, [isUserLoading, user, auth]);

  const robotDocRef = useMemoFirebase(
    () => (firestore && user ? doc(firestore, 'robot', 'main') : null),
    [firestore, user]
  );
  
  const { data: rawRobotState, isLoading: isRobotStateLoading } = useDoc<FirestoreRobotState>(robotDocRef);

  // Transformation Layer: Convert raw Firestore data to the ideal UI data structure.
  const displayState: RobotState = useMemo(() => {
    const defaultState: RobotState = {
      sensor_data: { temperature: 0, humidity: 0, gas_alert: false, obstacle_distance: 0 },
      vision_ai: { alert_image_url: '', fire_detected: false, person_detected: false },
      control: { robot_mode: 'stop' },
    };

    if (!rawRobotState) {
      return defaultState;
    }

    // Convert flat, string-based data into the nested structure the UI expects.
    const command = rawRobotState.command || 'STOP';
    let robotMode: RobotMode = 'stop';
    if (command === 'AUTO') robotMode = 'patrol';
    else if (command === 'FOLLOW') robotMode = 'follow';

    return {
      sensor_data: {
        temperature: parseFloat(rawRobotState.temp || '0'),
        humidity: parseFloat(rawRobotState.humidity || '0'),
        gas_alert: rawRobotState.smoke === '1' || rawRobotState.smoke === 'true',
        obstacle_distance: parseFloat(rawRobotState.diameter || '0'),
      },
      vision_ai: {
        alert_image_url: rawRobotState.alert_image_url || '',
        fire_detected: rawRobotState.fire_detected || false,
        person_detected: rawRobotState.person_detected || false,
      },
      control: {
        robot_mode: robotMode,
      },
    };
  }, [rawRobotState]);


  const handleModeChange = (mode: RobotMode) => {
    if (robotDocRef) {
      let command: 'AUTO' | 'FOLLOW' | 'STOP' = 'STOP';
      if (mode === 'patrol') command = 'AUTO';
      if (mode === 'follow') command = 'FOLLOW';
      
      // Update the flat 'command' field in Firestore.
      updateDocumentNonBlocking(robotDocRef, { 'command': command });
    }
  };

  if (isUserLoading || (user && isRobotStateLoading)) {
    return <FullPageSkeleton />;
  }

  const systemStatus = rawRobotState ? 'Online' : 'Offline';
  const isOnline = systemStatus === 'Online';

  return (
    <div className="flex min-h-screen w-full flex-col bg-background">
      <Header status={systemStatus} />
      <main className="flex-1 p-4 md:p-6 lg:p-8">
        <div className="mx-auto grid max-w-7xl gap-6 lg:grid-cols-5">
          <div className="lg:col-span-3">
            <div className="space-y-6">
              <VisionFeed data={displayState.vision_ai} />
              <ContextualAlert robotState={displayState} systemStatus={systemStatus} />
            </div>
          </div>
          <div className="lg:col-span-2">
            <div className="space-y-6">
              <TelemetryGrid data={displayState.sensor_data} isOnline={isOnline} />
              <CommandCenter
                mode={displayState.control.robot_mode}
                onModeChange={handleModeChange}
                isOnline={isOnline}
              />
            </div>
          </div>
        </div>
      </main>
      <footer className="border-t bg-background/80 py-4 text-center text-sm text-muted-foreground">
        <div className="mx-auto max-w-7xl">
          <p>
            <span className="font-semibold">Project by:</span> A.Sanketh Kumar, J.Laasya Priya, H.Manoj
          </p>
          <p className="mt-1">
            <span className="font-semibold">Guided by:</span> P.Srinivas Sir
          </p>
        </div>
      </footer>
    </div>
  );
}
