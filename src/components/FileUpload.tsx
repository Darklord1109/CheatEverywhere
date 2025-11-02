import { useCallback, useState } from 'react';
import { motion } from 'framer-motion';
import { Upload, X } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { useRoomStore } from '@/store/roomStore';
import { useToast } from '@/hooks/use-toast';

interface FileUploadProps {
  roomId: string;
}

const FileUpload = ({ roomId }: FileUploadProps) => {
  const addFile = useRoomStore((state) => state.addFile);
  const { toast } = useToast();
  const [uploading, setUploading] = useState(false);
  const [progress, setProgress] = useState(0);
  const [dragActive, setDragActive] = useState(false);

  const handleDrag = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  }, []);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFiles(e.dataTransfer.files);
    }
  }, []);

  const handleFiles = async (files: FileList) => {
    const validTypes = ['image/', 'application/pdf', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document', 'text/'];
    
    for (let i = 0; i < files.length; i++) {
      const file = files[i];
      const isValid = validTypes.some(type => file.type.startsWith(type));
      
      if (!isValid) {
        toast({
          title: 'Invalid file type',
          description: 'Only images, PDFs, DOCX, and text files are allowed',
          variant: 'destructive',
        });
        continue;
      }

      setUploading(true);
      
      // Simulate upload progress
      for (let p = 0; p <= 100; p += 10) {
        setProgress(p);
        await new Promise(resolve => setTimeout(resolve, 100));
      }

      // Create object URL for file preview
      const reader = new FileReader();
      reader.onload = (e) => {
        addFile(roomId, {
          name: file.name,
          type: file.type,
          size: file.size,
          url: e.target?.result as string,
        });
        
        setUploading(false);
        setProgress(0);
        
        toast({
          title: 'Upload successful',
          description: `${file.name} has been uploaded`,
        });
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Upload Files</CardTitle>
        <CardDescription>
          Drag and drop or click to upload images, PDFs, DOCX, or text files
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div
          className={`relative rounded-lg border-2 border-dashed transition-colors ${
            dragActive ? 'border-primary bg-primary/5' : 'border-muted'
          }`}
          onDragEnter={handleDrag}
          onDragLeave={handleDrag}
          onDragOver={handleDrag}
          onDrop={handleDrop}
        >
          <input
            type="file"
            id="file-upload"
            className="absolute inset-0 z-10 h-full w-full cursor-pointer opacity-0"
            onChange={(e) => e.target.files && handleFiles(e.target.files)}
            multiple
            accept="image/*,.pdf,.docx,.txt"
          />
          <div className="flex flex-col items-center justify-center py-12 px-4 text-center">
            <motion.div
              animate={{ y: dragActive ? -5 : 0 }}
              className="mb-4 rounded-full bg-primary/10 p-4"
            >
              <Upload className="h-8 w-8 text-primary" />
            </motion.div>
            <p className="mb-2 text-sm font-medium">
              {dragActive ? 'Drop files here' : 'Drag & drop files here'}
            </p>
            <p className="text-xs text-muted-foreground">or click to browse</p>
          </div>
        </div>

        {uploading && (
          <div className="mt-4 space-y-2">
            <div className="flex items-center justify-between text-sm">
              <span>Uploading...</span>
              <span>{progress}%</span>
            </div>
            <Progress value={progress} />
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default FileUpload;
