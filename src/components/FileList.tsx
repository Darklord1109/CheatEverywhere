import { useState } from 'react';
import { motion } from 'framer-motion';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { FileItem, useRoomStore } from '@/store/roomStore';
import { Download, Eye, Trash2, FileText, Image as ImageIcon, FileIcon } from 'lucide-react';
import FileViewerModal from './FileViewerModal';
import { useToast } from '@/hooks/use-toast';

interface FileListProps {
  roomId: string;
}

const FileList = ({ roomId }: FileListProps) => {
  const currentRoom = useRoomStore((state) => state.currentRoom);
  const removeFile = useRoomStore((state) => state.removeFile);
  const { toast } = useToast();
  const [selectedFile, setSelectedFile] = useState<FileItem | null>(null);

  const handleDelete = (fileId: string, fileName: string) => {
    removeFile(roomId, fileId);
    toast({
      title: 'File deleted',
      description: `${fileName} has been removed`,
    });
  };

  const handleDownload = (file: FileItem) => {
    const link = document.createElement('a');
    link.href = file.url;
    link.download = file.name;
    link.click();
  };

  const getFileIcon = (type: string) => {
    if (type.startsWith('image/')) return <ImageIcon className="h-5 w-5" />;
    if (type === 'application/pdf') return <FileText className="h-5 w-5" />;
    return <FileIcon className="h-5 w-5" />;
  };

  const formatFileSize = (bytes: number) => {
    if (bytes < 1024) return bytes + ' B';
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + ' KB';
    return (bytes / (1024 * 1024)).toFixed(1) + ' MB';
  };

  if (!currentRoom) return null;

  return (
    <>
      <Card>
        <CardHeader>
          <CardTitle>Files ({currentRoom.files.length})</CardTitle>
          <CardDescription>
            View, download, or delete your uploaded files
          </CardDescription>
        </CardHeader>
        <CardContent>
          {currentRoom.files.length === 0 ? (
            <p className="py-8 text-center text-muted-foreground">
              No files uploaded yet. Start by uploading some files above.
            </p>
          ) : (
            <div className="space-y-2">
              {currentRoom.files.map((file, index) => (
                <motion.div
                  key={file.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.05 }}
                  className="flex items-center justify-between rounded-lg border p-4 hover:bg-muted/50"
                >
                  <div className="flex items-center gap-3 flex-1 min-w-0">
                    <div className="rounded-md bg-primary/10 p-2 text-primary">
                      {getFileIcon(file.type)}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-medium truncate">{file.name}</p>
                      <p className="text-sm text-muted-foreground">
                        {formatFileSize(file.size)} • {new Date(file.uploadedAt).toLocaleDateString()}
                      </p>
                    </div>
                  </div>
                  <div className="flex gap-1 ml-2">
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => setSelectedFile(file)}
                    >
                      <Eye className="h-4 w-4" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => handleDownload(file)}
                    >
                      <Download className="h-4 w-4" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => handleDelete(file.id, file.name)}
                    >
                      <Trash2 className="h-4 w-4 text-destructive" />
                    </Button>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      <FileViewerModal
        file={selectedFile}
        open={!!selectedFile}
        onOpenChange={(open) => !open && setSelectedFile(null)}
      />
    </>
  );
};

export default FileList;
