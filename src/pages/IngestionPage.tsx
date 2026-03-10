import React, { useState, useCallback } from 'react';
import { useDropzone } from 'react-dropzone';
import { UploadCloud, File, X, CheckCircle2, Loader2, AlertCircle, FileWarning } from 'lucide-react';
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
interface UploadingFile {
  id: string;
  name: string;
  size: number;
  progress: number;
  status: 'uploading' | 'parsing' | 'completed' | 'error';
}
export function IngestionPage() {
  const [uploads, setUploads] = useState<UploadingFile[]>([]);
  const onDrop = useCallback((acceptedFiles: File[]) => {
    acceptedFiles.forEach(file => {
      const newId = crypto.randomUUID();
      const newFile: UploadingFile = {
        id: newId,
        name: file.name,
        size: file.size,
        progress: 0,
        status: 'uploading'
      };
      setUploads(prev => [newFile, ...prev]);
      // Simulate ingestion process
      let p = 0;
      const interval = setInterval(() => {
        p += Math.floor(Math.random() * 20) + 5;
        if (p >= 100) {
          p = 100;
          clearInterval(interval);
          setUploads(prev => prev.map(u => u.id === newId ? { ...u, progress: 100, status: 'parsing' } : u));
          setTimeout(() => {
            setUploads(prev => prev.map(u => u.id === newId ? { ...u, status: 'completed' } : u));
          }, 1500);
        } else {
          setUploads(prev => prev.map(u => u.id === newId ? { ...u, progress: p } : u));
        }
      }, 300);
    });
  }, []);
  const { getRootProps, getInputProps, isDragActive, isDragReject } = useDropzone({
    onDrop,
    accept: {
      'text/csv': ['.csv'],
      'application/json': ['.json'],
      'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet': ['.xlsx'],
      'text/plain': ['.txt'],
      'application/pdf': ['.pdf']
    },
    maxSize: 2147483648 // 2GB
  });
  const removeUpload = (id: string) => {
    setUploads(prev => prev.filter(u => u.id !== id));
  };
  const clearFinished = () => {
    setUploads(prev => prev.filter(u => u.status !== 'completed'));
  };
  return (
    <div className="max-w-4xl mx-auto space-y-10">
      <div className="text-center space-y-2">
        <h1 className="text-4xl font-bold tracking-tight">Ingestion Center</h1>
        <p className="text-muted-foreground text-lg">
          Unify your data silos. Drag and drop any dataset to start the intelligence pipeline.
        </p>
      </div>
      <div
        {...getRootProps()}
        className={cn(
          "group relative cursor-pointer overflow-hidden rounded-3xl border-2 border-dashed transition-all duration-300 p-12 text-center",
          isDragActive ? "border-indigo-500 bg-indigo-500/5 scale-[1.01]" : "border-border hover:border-indigo-500/50 hover:bg-indigo-500/[0.02]",
          isDragReject && "border-rose-500 bg-rose-500/5"
        )}
      >
        <input {...getInputProps()} />
        <div className="absolute inset-0 bg-gradient-to-b from-indigo-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
        <div className="relative z-10 space-y-4">
          <div className={cn(
            "mx-auto w-16 h-16 rounded-2xl flex items-center justify-center transition-all duration-300",
            isDragActive ? "bg-indigo-600 scale-110" : "bg-secondary group-hover:bg-indigo-600 group-hover:scale-105"
          )}>
            {isDragReject ? (
              <FileWarning className="w-8 h-8 text-rose-500" />
            ) : (
              <UploadCloud className={cn(
                "w-8 h-8 transition-colors",
                isDragActive ? "text-white" : "text-muted-foreground group-hover:text-white"
              )} />
            )}
          </div>
          <div className="space-y-1">
            <p className="text-xl font-semibold">
              {isDragActive ? "Drop to upload" : "Drop files here or click to browse"}
            </p>
            <p className="text-sm text-muted-foreground">Supported formats: CSV, JSON, XLSX, TXT, PDF (Max 2GB)</p>
          </div>
        </div>
      </div>
      <div className="space-y-4">
        <div className="flex items-center justify-between px-1">
          <h2 className="text-lg font-semibold">Current Pipeline</h2>
          <Button variant="ghost" size="sm" onClick={clearFinished} disabled={!uploads.some(u => u.status === 'completed')}>
            Clear Finished
          </Button>
        </div>
        <div className="grid gap-3">
          {uploads.length === 0 ? (
            <Card className="border-dashed py-12 text-center text-muted-foreground">
              <p>No active uploads or parsing tasks.</p>
            </Card>
          ) : (
            uploads.map((file) => (
              <Card key={file.id} className="overflow-hidden border-border/40 hover:shadow-sm transition-shadow">
                <CardContent className="p-4 sm:p-6">
                  <div className="flex items-center gap-4">
                    <div className="p-3 rounded-xl bg-secondary">
                      <File className="w-5 h-5 text-indigo-500" />
                    </div>
                    <div className="flex-1 space-y-2">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="font-medium truncate max-w-[200px] sm:max-w-xs">{file.name}</p>
                          <p className="text-xs text-muted-foreground">{(file.size / 1024 / 1024).toFixed(2)} MB</p>
                        </div>
                        <div className="flex items-center gap-2">
                          {file.status === 'completed' && <Badge className="bg-emerald-500/10 text-emerald-500 border-none"><CheckCircle2 className="w-3 h-3 mr-1" /> Ready</Badge>}
                          {file.status === 'parsing' && <Badge className="bg-indigo-500/10 text-indigo-500 border-none"><Loader2 className="w-3 h-3 mr-1 animate-spin" /> Parsing</Badge>}
                          {file.status === 'uploading' && <span className="text-xs font-mono font-medium text-muted-foreground">{file.progress}%</span>}
                          <Button 
                            variant="ghost" 
                            size="icon" 
                            className="h-8 w-8 text-muted-foreground hover:text-rose-500"
                            onClick={() => removeUpload(file.id)}
                          >
                            <X className="w-4 h-4" />
                          </Button>
                        </div>
                      </div>
                      <Progress value={file.progress} className="h-1.5" />
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))
          )}
        </div>
      </div>
      <footer className="bg-secondary/20 rounded-2xl p-6 flex items-start gap-4 border border-border/50">
        <AlertCircle className="w-5 h-5 text-indigo-500 mt-0.5" />
        <div className="text-sm space-y-1">
          <p className="font-semibold text-foreground">Pro Tip: Intelligent Metadata</p>
          <p className="text-muted-foreground leading-relaxed">
            Nexus automatically detects delimiters in CSVs and flattens nested JSON structures for better AI analysis.
            Once uploaded, these files are immediately available in the Data Explorer for unified querying.
          </p>
        </div>
      </footer>
    </div>
  );
}