import Image from 'next/image';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import type { VisionAI } from '@/lib/types';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { ShieldAlert, User } from 'lucide-react';

export function VisionFeed({ data }: { data: VisionAI }) {
  const placeholder = PlaceHolderImages.find(p => p.id === 'vision-feed-alert');

  // Use the live image URL if available, otherwise use the placeholder.
  const imageUrl = data.alert_image_url || placeholder?.imageUrl;

  return (
    <Card>
      <CardHeader>
        <CardTitle>AI Vision & Security Feed</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="relative aspect-[4/3] w-full overflow-hidden rounded-lg border-2 border-primary/20 bg-black">
          {imageUrl && (
            <Image
              src={imageUrl}
              alt="Robot camera feed"
              fill
              className="object-cover transition-all hover:scale-105"
              data-ai-hint={placeholder?.imageHint}
              priority
            />
          )}
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
          <div className="pointer-events-none absolute top-2 left-2 rounded-full bg-black/50 px-3 py-1 text-xs text-white">
            Inspection Camera (ESP32-CAM)
          </div>
        </div>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <Badge
            variant={data.fire_detected ? 'destructive' : 'secondary'}
            className="flex h-12 items-center justify-center gap-2 text-base"
          >
            <ShieldAlert className="h-5 w-5" />
            <span>Fire: {data.fire_detected ? 'DETECTED' : 'None'}</span>
          </Badge>
          <Badge
            variant={data.person_detected ? 'destructive' : 'secondary'}
            className="flex h-12 items-center justify-center gap-2 text-base"
          >
            <User className="h-5 w-5" />
            <span>Human: {data.person_detected ? 'DETECTED' : 'None'}</span>
          </Badge>
        </div>
      </CardContent>
    </Card>
  );
}
