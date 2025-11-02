import { useState, useEffect } from 'react';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Room, useRoomStore } from '@/store/roomStore';
import { useToast } from '@/hooks/use-toast';
import { useNavigate } from 'react-router-dom';
import { Trash2 } from 'lucide-react';

interface RoomSettingsModalProps {
  room: Room;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const RoomSettingsModal = ({ room, open, onOpenChange }: RoomSettingsModalProps) => {
  const updateRoom = useRoomStore((state) => state.updateRoom);
  const deleteRoom = useRoomStore((state) => state.deleteRoom);
  const { toast } = useToast();
  const navigate = useNavigate();

  const [password, setPassword] = useState('');
  const [expiry, setExpiry] = useState('never');

  useEffect(() => {
    if (room.expiry) {
      const now = new Date();
      const diff = Math.ceil((room.expiry.getTime() - now.getTime()) / (1000 * 60 * 60 * 24));
      setExpiry(diff.toString());
    }
  }, [room]);

  const handleSave = () => {
    const updates: Partial<Room> = {};
    
    if (password) {
      updates.password = password;
    }

    if (expiry !== 'never') {
      const days = parseInt(expiry);
      const expiryDate = new Date();
      expiryDate.setDate(expiryDate.getDate() + days);
      updates.expiry = expiryDate;
    } else {
      updates.expiry = undefined;
    }

    updateRoom(room.id, updates);
    
    toast({
      title: 'Settings updated',
      description: 'Room settings have been saved',
    });
    
    onOpenChange(false);
    setPassword('');
  };

  const handleDelete = () => {
    if (confirm('Are you sure you want to delete this room? This action cannot be undone.')) {
      deleteRoom(room.id);
      toast({
        title: 'Room deleted',
        description: 'The room and all its files have been removed',
      });
      navigate('/');
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Room Settings</DialogTitle>
          <DialogDescription>
            Manage your room settings and security
          </DialogDescription>
        </DialogHeader>
        <div className="space-y-6 py-4">
          <div className="space-y-2">
            <Label htmlFor="new-password">Change Password</Label>
            <Input
              id="new-password"
              type="password"
              placeholder="Enter new password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="expiry">Room Expiry</Label>
            <Select value={expiry} onValueChange={setExpiry}>
              <SelectTrigger id="expiry">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="1">1 Day</SelectItem>
                <SelectItem value="7">7 Days</SelectItem>
                <SelectItem value="30">30 Days</SelectItem>
                <SelectItem value="never">Never</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="flex gap-3">
            <Button onClick={handleSave} className="flex-1">
              Save Changes
            </Button>
            <Button variant="destructive" onClick={handleDelete}>
              <Trash2 className="mr-2 h-4 w-4" />
              Delete Room
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default RoomSettingsModal;
