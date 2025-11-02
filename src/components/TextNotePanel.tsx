import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { useRoomStore } from '@/store/roomStore';
import { useToast } from '@/hooks/use-toast';
import { Save } from 'lucide-react';

interface TextNotePanelProps {
  roomId: string;
}

const TextNotePanel = ({ roomId }: TextNotePanelProps) => {
  const saveNote = useRoomStore((state) => state.saveNote);
  const currentRoom = useRoomStore((state) => state.currentRoom);
  const { toast } = useToast();
  const [content, setContent] = useState('');

  useEffect(() => {
    if (currentRoom?.notes && currentRoom.notes.length > 0) {
      setContent(currentRoom.notes[0].content);
    }
  }, [currentRoom]);

  const handleSave = () => {
    saveNote(roomId, content);
    toast({
      title: 'Note saved',
      description: 'Your text note has been saved successfully',
    });
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Text Notes</CardTitle>
        <CardDescription>
          Write and save text notes for quick reference
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <Textarea
          placeholder="Start typing your notes here..."
          value={content}
          onChange={(e) => setContent(e.target.value)}
          rows={8}
          className="resize-none"
        />
        <Button onClick={handleSave} className="w-full">
          <Save className="mr-2 h-4 w-4" />
          Save Note
        </Button>
      </CardContent>
    </Card>
  );
};

export default TextNotePanel;
