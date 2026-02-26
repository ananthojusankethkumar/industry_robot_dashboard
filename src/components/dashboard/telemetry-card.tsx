import type { ReactNode } from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';

interface TelemetryCardProps {
  title: string;
  icon: ReactNode;
  children: ReactNode;
}

export function TelemetryCard({ title, icon, children }: TelemetryCardProps) {
  return (
    <Card className="transition-all hover:border-primary/50">
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium text-muted-foreground">{title}</CardTitle>
        {icon}
      </CardHeader>
      <CardContent>{children}</CardContent>
    </Card>
  );
}
