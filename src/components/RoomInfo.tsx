import { QRCodeSVG } from 'qrcode.react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Copy, Check } from 'lucide-react';
import { useState } from 'react';
import { Room } from '@/store/roomStore';

interface RoomInfoProps {
  room: Room;
}

const RoomInfo = ({ room }: RoomInfoProps) => {
  const [copied, setCopied] = useState(false);
  const roomUrl = `${window.location.origin}/open?room=${encodeURIComponent(room.name)}`;

  const handleCopy = () => {
    navigator.clipboard.writeText(roomUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Share Room</CardTitle>
        <CardDescription>
          Share this link or QR code with others to grant access
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex items-center gap-2">
          <Input
            value={roomUrl}
            readOnly
            className="flex-1"
          />
          <Button
            variant="outline"
            size="icon"
            onClick={handleCopy}
          >
            {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
          </Button>
        </div>

        <div className="flex justify-center rounded-lg border bg-background p-4">
          <QRCodeSVG value={roomUrl} size={200} />
        </div>

        {room.expiry && (
          <p className="text-sm text-muted-foreground text-center">
            Expires on {new Date(room.expiry).toLocaleDateString()}
          </p>
        )}
      </CardContent>
    </Card>
  );
};

// Add missing Input import
import { Input } from '@/components/ui/input';

export default RoomInfo;
