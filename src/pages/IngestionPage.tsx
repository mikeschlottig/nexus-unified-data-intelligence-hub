import React, { useState, useCallback } from 'react';
import { useDropzone } from 'react-dropzone';
import { UploadCloud, File, X, CheckCircle2, Loader2, AlertCircle, FileWarning } from 'lucide-react';
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { useNexusStore, Dataset } from "@/lib/store";
import { toast } from "sonner";
interface UploadingFile {
  id: string;
  name: string;
  size: number;
  progress: number;
  status: 'uploading' | 'parsing' | 'completed' | 'error';
}
export function IngestionPage() {
  const [uploads, setUploads] = useState<UploadingFile[]>([]);
  const addDataset = useNexusStore(s => s.addDataset);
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
      let p = 0;
      const interval = setInterval(() => {
        p += Math.floor(Math.random() * 20) + 5;
        if (p >= 100) {
          p = 100;
          clearInterval(interval);
          setUploads(prev => prev.map(u => u.id === newId ? { ...u, progress: 100, status: 'parsing' } : u));
          setTimeout(() => {
            const extension = file.name.split('.').pop()?.toUpperCase() as any;
            const newDataset: Dataset = {
              id: newId,
              name: file.name,
              size: `${(file.size / 1024 / 1024).toFixed(2)} MB`,
              format: extension || 'TXT',
              status: 'Synced',
              lastModified: new Date().toLocaleString()
            };
            addDataset(newDataset);
            setUploads(prev => prev.map(u => u.id === newId ? { ...u, status: 'completed' } : u));
            toast.success(`Ingestion Complete: ${file.name}`, {
              description: "The dataset is now available in the Data Explorer."
            });
          }, 1500);
        } else {
          setUploads(prev => prev.map(u => u.id === newId ? { ...u, progress: p } : u));
        }
      }, 300);
    });
  }, [addDataset]);
  const { getRootProps, getInputProps, isDragActive, isDragReject } = useDropzone({
    onDrop,
    accept: {
      'text/csv': ['.csv'],
      'application/json': ['.json'],
      'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet': ['.xlsx'],
      'text/plain': ['.txt'],
      'application/pdf': ['.pdf']
    }
  });
  return (
    <div className="max-w-4xl mx-auto space-y-10">
      <div className="text-center space-y-2">
        <h1 className="text-4xl font-bold tracking-tight">Ingestion Center</h1>
        <p className="text-muted-foreground text-lg">Unify your data silos. Drag and drop any dataset to start the intelligence pipeline.</p>
      </div>
      <div {...getRootProps()} className={cn(
        "group relative cursor-pointer overflow-hidden rounded-3xl border-2 border-dashed transition-all duration-300 p-12 text-center",
        isDragActive ? "border-indigo-500 bg-indigo-500/5 scale-[1.01]" : "border-border hover:border-indigo-500/50 hover:bg-indigo-500/[0.02]"
      )}>
        <input {...getInputProps()} />
        <div className="relative z-10 space-y-4">
          <div className={cn("mx-auto w-16 h-16 rounded-2xl flex items-center justify-center transition-all duration-300 bg-secondary group-hover:bg-indigo-600 group-hover:scale-105")}>
            <UploadCloud className="w-8 h-8 text-muted-foreground group-hover:text-white" />
          </div>
          <div className="space-y-1">
            <p className="text-xl font-semibold">{isDragActive ? "Drop to upload" : "Drop files here or click to browse"}</p>
            <p className="text-sm text-muted-foreground">CSV, JSON, XLSX, TXT, PDF (Max 2GB)</p>
          </div>
        </div>
      </div>
      <div className="space-y-4">
        <div className="flex items-center justify-between px-1">
          <h2 className="text-lg font-semibold">Current Pipeline</h2>
          <Button variant="ghost" size="sm" onClick={() => setUploads(prev => prev.filter(u => u.status !== 'completed'))}>Clear Finished</Button>
        </div>
        <div className="grid gap-3">
          {uploads.length === 0 ? (
            <Card className="border-dashed py-12 text-center text-muted-foreground"><p>No active tasks.</p></Card>
          ) : (
            uploads.map((file) => (
              <Card key={file.id} className="overflow-hidden border-border/40 hover:shadow-sm transition-shadow">
                <CardContent className="p-4 sm:p-6">
                  <div className="flex items-center gap-4">
                    <div className="p-3 rounded-xl bg-secondary"><File className="w-5 h-5 text-indigo-500" /></div>
                    <div className="flex-1 space-y-2">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="font-medium truncate max-w-[200px]">{file.name}</p>
                          <p className="text-xs text-muted-foreground">{(file.size / 1024 / 1024).toFixed(2)} MB</p>
                        </div>
                        <div className="flex items-center gap-2">
                          {file.status === 'completed' && <Badge className="bg-emerald-500/10 text-emerald-500 border-none">Ready</Badge>}
                          {file.status === 'parsing' && <Badge className="bg-indigo-500/10 text-indigo-500 border-none animate-pulse">Parsing</Badge>}
                          <Button variant="ghost" size="icon" onClick={() => setUploads(u => u.filter(f => f.id !== file.id))}><X className="w-4 h-4" /></Button>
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
    </div>
  );
}