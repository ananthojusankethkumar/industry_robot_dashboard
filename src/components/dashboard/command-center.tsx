import { Button } from '@/components/ui/button';
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from '@/components/ui/card';
import type { RobotMode } from '@/lib/types';
import { Bot, Footprints, ShieldAlert } from 'lucide-react';

interface CommandCenterProps {
  mode: RobotMode;
  onModeChange: (mode: RobotMode) => void;
  isOnline: boolean;
}

export function CommandCenter({ mode, onModeChange, isOnline }: CommandCenterProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Robot Command Center</CardTitle>
        <CardDescription>
          Current Mode: <span className="font-bold text-primary">{isOnline ? mode.toUpperCase() : 'OFFLINE'}</span>
        </CardDescription>
      </CardHeader>
      <CardContent className="flex flex-col space-y-3">
        <Button
          variant={mode === 'patrol' ? 'default' : 'outline'}
          size="lg"
          onClick={() => onModeChange('patrol')}
          disabled={!isOnline}
        >
          <Bot className="mr-2 h-5 w-5" />
          [ Patrol Mode ]
        </Button>
        <Button
          variant={mode === 'follow' ? 'default' : 'outline'}
          size="lg"
          onClick={() => onModeChange('follow')}
          disabled={!isOnline}
        >
          <Footprints className="mr-2 h-5 w-5" />
          [ Follow Me ]
        </Button>
        <Button
          variant="destructive"
          size="lg"
          className="mt-4 font-bold"
          onClick={() => onModeChange('stop')}
          disabled={!isOnline}
        >
          <ShieldAlert className="mr-2 h-5 w-5" />[ EMERGENCY STOP ]
        </Button>
      </CardContent>
    </Card>
  );
}
