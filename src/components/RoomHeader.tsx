import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Settings, LogOut } from 'lucide-react';
import { Room } from '@/store/roomStore';

interface RoomHeaderProps {
  room: Room;
  onSettingsClick: () => void;
  onLogout: () => void;
}

const RoomHeader = ({ room, onSettingsClick, onLogout }: RoomHeaderProps) => {
  return (
    <header className="border-b bg-card">
      <div className="container mx-auto flex items-center justify-between py-4 px-4">
        <div>
          <h1 className="text-2xl font-bold">{room.name}</h1>
          {room.description && (
            <p className="text-sm text-muted-foreground">{room.description}</p>
          )}
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="icon" onClick={onSettingsClick}>
            <Settings className="h-4 w-4" />
          </Button>
          <Link to="/">
            <Button variant="ghost" size="icon" onClick={onLogout}>
              <LogOut className="h-4 w-4" />
            </Button>
          </Link>
        </div>
      </div>
    </header>
  );
};

export default RoomHeader;
