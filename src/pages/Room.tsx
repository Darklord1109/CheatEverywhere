import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useRoomStore } from '@/store/roomStore';
import RoomHeader from '@/components/RoomHeader';
import FileUpload from '@/components/FileUpload';
import TextNotePanel from '@/components/TextNotePanel';
import FileList from '@/components/FileList';
import RoomInfo from '@/components/RoomInfo';
import RoomSettingsModal from '@/components/RoomSettingsModal';

const Room = () => {
  const { roomId } = useParams();
  const navigate = useNavigate();
  const currentRoom = useRoomStore((state) => state.currentRoom);
  const setCurrentRoom = useRoomStore((state) => state.setCurrentRoom);
  const rooms = useRoomStore((state) => state.rooms);
  const [settingsOpen, setSettingsOpen] = useState(false);

  useEffect(() => {
    if (!roomId) {
      navigate('/');
      return;
    }

    const room = rooms.find((r) => r.id === roomId);
    if (!room) {
      navigate('/');
      return;
    }

    setCurrentRoom(room);
  }, [roomId, rooms, navigate, setCurrentRoom]);

  const handleLogout = () => {
    setCurrentRoom(null);
  };

  if (!currentRoom) {
    return null;
  }

  return (
    <div className="min-h-screen bg-background">
      <RoomHeader
        room={currentRoom}
        onSettingsClick={() => setSettingsOpen(true)}
        onLogout={handleLogout}
      />

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.4 }}
        className="container mx-auto py-8 px-4"
      >
        <div className="grid gap-6 lg:grid-cols-3">
          {/* Left Column */}
          <div className="space-y-6 lg:col-span-2">
            <FileUpload roomId={currentRoom.id} />
            <TextNotePanel roomId={currentRoom.id} />
            <FileList roomId={currentRoom.id} />
          </div>

          {/* Right Column */}
          <div className="space-y-6">
            <RoomInfo room={currentRoom} />
          </div>
        </div>
      </motion.div>

      <RoomSettingsModal
        room={currentRoom}
        open={settingsOpen}
        onOpenChange={setSettingsOpen}
      />
    </div>
  );
};

export default Room;
