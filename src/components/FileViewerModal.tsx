import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { FileItem } from '@/store/roomStore';
import { Button } from '@/components/ui/button';
import { Download } from 'lucide-react';

interface FileViewerModalProps {
  file: FileItem | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const FileViewerModal = ({ file, open, onOpenChange }: FileViewerModalProps) => {
  if (!file) return null;

  const handleDownload = () => {
    const link = document.createElement('a');
    link.href = file.url;
    link.download = file.name;
    link.click();
  };

  const renderPreview = () => {
    if (file.type.startsWith('image/')) {
      return (
        <img
          src={file.url}
          alt={file.name}
          className="max-h-[70vh] w-full rounded-lg object-contain"
        />
      );
    }

    if (file.type === 'application/pdf') {
      return (
        <iframe
          src={file.url}
          className="h-[70vh] w-full rounded-lg"
          title={file.name}
        />
      );
    }

    if (file.type.startsWith('text/')) {
      return (
        <div className="max-h-[70vh] overflow-auto rounded-lg border bg-muted p-4">
          <pre className="whitespace-pre-wrap font-mono text-sm">{file.url}</pre>
        </div>
      );
    }

    return (
      <div className="py-12 text-center">
        <p className="text-muted-foreground">Preview not available for this file type</p>
        <Button onClick={handleDownload} className="mt-4">
          <Download className="mr-2 h-4 w-4" />
          Download File
        </Button>
      </div>
    );
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-4xl">
        <DialogHeader>
          <DialogTitle>{file.name}</DialogTitle>
        </DialogHeader>
        <div className="mt-4">
          {renderPreview()}
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default FileViewerModal;
