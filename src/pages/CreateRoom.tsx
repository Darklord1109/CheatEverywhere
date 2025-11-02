import { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate, Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useRoomStore } from '@/store/roomStore';
import { useToast } from '@/hooks/use-toast';
import { ArrowLeft, Lock } from 'lucide-react';

const CreateRoom = () => {
  const navigate = useNavigate();
  const createRoom = useRoomStore((state) => state.createRoom);
  const { toast } = useToast();
  
  const [formData, setFormData] = useState({
    name: '',
    password: '',
    description: '',
    expiry: 'never',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.name || !formData.password) {
      toast({
        title: 'Error',
        description: 'Room name and password are required',
        variant: 'destructive',
      });
      return;
    }

    let expiryDate: Date | undefined;
    if (formData.expiry !== 'never') {
      const days = parseInt(formData.expiry);
      expiryDate = new Date();
      expiryDate.setDate(expiryDate.getDate() + days);
    }

    const room = createRoom({
      name: formData.name,
      password: formData.password,
      description: formData.description || undefined,
      expiry: expiryDate,
    });

    toast({
      title: 'Room created successfully!',
      description: 'Remember your name and password.',
    });

    navigate(`/room/${room.id}`);
  };

  return (
    <div className="min-h-screen bg-background py-12 px-4">
      <div className="container mx-auto max-w-2xl">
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
                <Lock className="h-8 w-8 text-primary" />
              </div>
              <CardTitle className="text-3xl">Create a Room</CardTitle>
              <CardDescription>
                Set up a secure space to share files with your peers
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="name">Room Name *</Label>
                  <Input
                    id="name"
                    placeholder="e.g., CS101 Study Group"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="password">Password *</Label>
                  <Input
                    id="password"
                    type="password"
                    placeholder="Choose a secure password"
                    value={formData.password}
                    onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="description">Description (Optional)</Label>
                  <Textarea
                    id="description"
                    placeholder="What's this room for?"
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    rows={3}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="expiry">Room Expiry</Label>
                  <Select
                    value={formData.expiry}
                    onValueChange={(value) => setFormData({ ...formData, expiry: value })}
                  >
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

                <Button type="submit" className="w-full" size="lg">
                  Create Room
                </Button>
              </form>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  );
};

export default CreateRoom;
