import { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate, Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useRoomStore } from '@/store/roomStore';
import { useToast } from '@/hooks/use-toast';
import { ArrowLeft, DoorOpen } from 'lucide-react';

const OpenRoom = () => {
  const navigate = useNavigate();
  const openRoom = useRoomStore((state) => state.openRoom);
  const { toast } = useToast();
  
  const [formData, setFormData] = useState({
    name: '',
    password: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const room = openRoom(formData.name, formData.password);
    
    if (room) {
      toast({
        title: 'Access granted!',
        description: `Welcome to ${room.name}`,
      });
      navigate(`/room/${room.id}`);
    } else {
      toast({
        title: 'Access denied',
        description: 'Invalid room name or password',
        variant: 'destructive',
      });
    }
  };

  return (
    <div className="min-h-screen bg-background py-12 px-4">
      <div className="container mx-auto max-w-md">
        <Link to="/">
          <Button variant="ghost" className="mb-6">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Home
          </Button>
        </Link>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
        >
          <Card className="shadow-large">
            <CardHeader className="text-center">
              <div className="mx-auto mb-4 inline-flex rounded-full bg-primary/10 p-3">
                <DoorOpen className="h-8 w-8 text-primary" />
              </div>
              <CardTitle className="text-3xl">Open a Room</CardTitle>
              <CardDescription>
                Enter the room name and password to access files
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="name">Room Name</Label>
                  <Input
                    id="name"
                    placeholder="Enter room name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="password">Password</Label>
                  <Input
                    id="password"
                    type="password"
                    placeholder="Enter password"
                    value={formData.password}
                    onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                    required
                  />
                </div>

                <Button type="submit" className="w-full" size="lg">
                  Open Room
                </Button>
              </form>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  );
};

export default OpenRoom;
