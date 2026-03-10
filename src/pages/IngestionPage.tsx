import React, { useState, useCallback } from 'react';
import { UploadCloud, File, X, CheckCircle2, Loader2, AlertCircle } from 'lucide-react';
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
interface UploadingFile {
  id: string;
  name: string;
  size: number;
  progress: number;
  status: 'uploading' | 'parsing' | 'completed' | 'error';
}
export function IngestionPage() {
  const [uploads, setUploads] = useState<UploadingFile[]>([
    { id: '1', name: 'Q4_Projections.xlsx', size: 2400000, progress: 100, status: 'completed' },
    { id: '2', name: 'Log_Events_May.json', size: 15400000, progress: 45, status: 'uploading' },
  ]);
  const onDrop = useCallback(() => {
    // Simulated upload for demo
    const newId = Math.random().toString(36).substr(2, 9);
    const newFile: UploadingFile = {
      id: newId,
      name: `New_Dataset_${newId.slice(0, 3)}.csv`,
      size: 5000000,
      progress: 0,
      status: 'uploading'
    };
    setUploads(prev => [newFile, ...prev]);
    // Simulate progress
    let p = 0;
    const interval = setInterval(() => {
      p += 10;
      setUploads(prev => prev.map(u => u.id === newId ? { 
        ...u, 
        progress: p, 
        status: p >= 100 ? 'parsing' : 'uploading' 
      } : u));
      if (p >= 100) {
        clearInterval(interval);
        setTimeout(() => {
          setUploads(prev => prev.map(u => u.id === newId ? { ...u, status: 'completed' } : u));
        }, 1500);
      }
    }, 400);
  }, []);
  return (
    <div className="max-w-4xl mx-auto space-y-10">
      <div className="text-center space-y-2">
        <h1 className="text-4xl font-bold tracking-tight">Ingestion Center</h1>
        <p className="text-muted-foreground text-lg">
          Unify your data silos. Drag and drop any dataset to start the intelligence pipeline.
        </p>
      </div>
      {/* Drag & Drop Zone */}
      <div 
        onClick={onDrop}
        className="group relative cursor-pointer overflow-hidden rounded-3xl border-2 border-dashed border-border hover:border-indigo-500/50 hover:bg-indigo-500/[0.02] transition-all duration-300 p-12 text-center"
      >
        <div className="absolute inset-0 bg-gradient-to-b from-indigo-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
        <div className="relative z-10 space-y-4">
          <div className="mx-auto w-16 h-16 rounded-2xl bg-secondary flex items-center justify-center group-hover:scale-110 group-hover:bg-indigo-600 transition-all duration-300">
            <UploadCloud className="w-8 h-8 text-muted-foreground group-hover:text-white transition-colors" />
          </div>
          <div className="space-y-1">
            <p className="text-xl font-semibold">Drop files here or click to browse</p>
            <p className="text-sm text-muted-foreground">Supported formats: CSV, JSON, XLS, TXT, PDF (Max 2GB)</p>
          </div>
        </div>
      </div>
      {/* Recent Uploads */}
      <div className="space-y-4">
        <div className="flex items-center justify-between px-1">
          <h2 className="text-lg font-semibold">Recent Processing</h2>
          <Button variant="ghost" size="sm" onClick={() => setUploads([])}>Clear Finished</Button>
        </div>
        <div className="grid gap-3">
          {uploads.length === 0 ? (
            <Card className="border-dashed py-12 text-center text-muted-foreground">
              <p>No active uploads or parsing tasks.</p>
            </Card>
          ) : (
            uploads.map((file) => (
              <Card key={file.id} className="overflow-hidden border-border/40">
                <CardContent className="p-4 sm:p-6">
                  <div className="flex items-center gap-4">
                    <div className="p-3 rounded-xl bg-secondary">
                      <File className="w-5 h-5 text-indigo-500" />
                    </div>
                    <div className="flex-1 space-y-2">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="font-medium">{file.name}</p>
                          <p className="text-xs text-muted-foreground">{(file.size / 1024 / 1024).toFixed(2)} MB</p>
                        </div>
                        <div className="flex items-center gap-2">
                          {file.status === 'completed' && <Badge className="bg-emerald-500/10 text-emerald-500 border-none"><CheckCircle2 className="w-3 h-3 mr-1" /> Ready</Badge>}
                          {file.status === 'parsing' && <Badge className="bg-indigo-500/10 text-indigo-500 border-none"><Loader2 className="w-3 h-3 mr-1 animate-spin" /> Parsing</Badge>}
                          {file.status === 'uploading' && <span className="text-sm font-medium text-muted-foreground">{file.progress}%</span>}
                          <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground hover:text-rose-500">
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
          <p className="font-semibold text-foreground">Pro Tip: Automated Parsing</p>
          <p className="text-muted-foreground leading-relaxed">
            Nexus automatically detects delimiters in CSVs and flattens nested JSON structures for better AI analysis. 
            Once uploaded, these files are immediately available in the Data Explorer.
          </p>
        </div>
      </footer>
    </div>
  );
}