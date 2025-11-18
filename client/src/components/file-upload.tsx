import { useCallback, useState } from "react";
import { Upload, X, FileText, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";

interface UploadedFile {
  id: string;
  name: string;
  size: number;
  progress: number;
  status: "uploading" | "completed" | "error";
}

interface FileUploadProps {
  onFilesSelected?: (files: File[]) => void;
  accept?: string;
  maxSize?: number;
}

export function FileUpload({ onFilesSelected, accept, maxSize = 100 * 1024 * 1024 }: FileUploadProps) {
  const [files, setFiles] = useState<UploadedFile[]>([]);
  const [isDragging, setIsDragging] = useState(false);

  const handleFiles = useCallback(
    (selectedFiles: FileList | null) => {
      if (!selectedFiles) return;

      const fileArray = Array.from(selectedFiles);
      onFilesSelected?.(fileArray);

      const newFiles: UploadedFile[] = fileArray.map((file) => ({
        id: Math.random().toString(36),
        name: file.name,
        size: file.size,
        progress: 0,
        status: "uploading" as const,
      }));

      setFiles((prev) => [...prev, ...newFiles]);

      // Simulate upload progress
      newFiles.forEach((file) => {
        let progress = 0;
        const interval = setInterval(() => {
          progress += 10;
          if (progress >= 100) {
            clearInterval(interval);
            setFiles((prev) =>
              prev.map((f) =>
                f.id === file.id ? { ...f, progress: 100, status: "completed" } : f
              )
            );
          } else {
            setFiles((prev) =>
              prev.map((f) => (f.id === file.id ? { ...f, progress } : f))
            );
          }
        }, 200);
      });
    },
    [onFilesSelected]
  );

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      setIsDragging(false);
      handleFiles(e.dataTransfer.files);
    },
    [handleFiles]
  );

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  }, []);

  const handleDragLeave = useCallback(() => {
    setIsDragging(false);
  }, []);

  const removeFile = (id: string) => {
    setFiles((prev) => prev.filter((f) => f.id !== id));
  };

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return "0 Bytes";
    const k = 1024;
    const sizes = ["Bytes", "KB", "MB", "GB"];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return Math.round(bytes / Math.pow(k, i) * 100) / 100 + " " + sizes[i];
  };

  return (
    <div className="space-y-4">
      <div
        onDrop={handleDrop}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        className={`border-2 border-dashed min-h-64 flex flex-col items-center justify-center p-8 transition-colors ${
          isDragging
            ? "border-primary bg-primary/5"
            : "border-border hover-elevate"
        }`}
        data-testid="dropzone-file-upload"
      >
        <Upload className={`h-12 w-12 mb-4 ${isDragging ? "text-primary" : "text-muted-foreground"}`} />
        <h3 className="text-lg font-semibold mb-2">
          {isDragging ? "Drop files here" : "Upload files"}
        </h3>
        <p className="text-sm text-muted-foreground mb-4 text-center">
          Drag and drop files here, or click to browse
        </p>
        <label>
          <input
            type="file"
            multiple
            accept={accept}
            onChange={(e) => handleFiles(e.target.files)}
            className="hidden"
            data-testid="input-file"
          />
          <Button type="button" variant="outline" asChild>
            <span>Browse Files</span>
          </Button>
        </label>
        <p className="text-xs text-muted-foreground mt-4">
          Maximum file size: {formatFileSize(maxSize)}
        </p>
      </div>

      {files.length > 0 && (
        <div className="border">
          <div className="bg-muted/50 px-4 py-3 border-b">
            <h4 className="text-xs font-semibold uppercase tracking-wider">Uploaded Files</h4>
          </div>
          <div className="divide-y">
            {files.map((file) => (
              <div key={file.id} className="p-4 hover-elevate" data-testid={`file-item-${file.id}`}>
                <div className="flex items-start gap-3">
                  <FileText className="h-5 w-5 text-muted-foreground flex-shrink-0 mt-0.5" />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2 mb-2">
                      <div className="flex-1 min-w-0">
                        <p className="font-medium truncate">{file.name}</p>
                        <p className="text-xs text-muted-foreground">
                          {formatFileSize(file.size)}
                        </p>
                      </div>
                      <div className="flex items-center gap-2">
                        {file.status === "completed" && (
                          <CheckCircle2 className="h-4 w-4 text-green-600" />
                        )}
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => removeFile(file.id)}
                          className="h-6 w-6"
                          data-testid={`button-remove-${file.id}`}
                        >
                          <X className="h-3 w-3" />
                        </Button>
                      </div>
                    </div>
                    {file.status === "uploading" && (
                      <div className="space-y-1">
                        <Progress value={file.progress} className="h-2" />
                        <p className="text-xs text-muted-foreground">{file.progress}%</p>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
