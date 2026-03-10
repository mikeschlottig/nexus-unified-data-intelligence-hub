import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  FileText, 
  BarChart3, 
  ShieldCheck, 
  History, 
  Download, 
  Filter, 
  Calendar,
  MoreVertical,
  ArrowRight,
  Plus
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { toast } from "sonner";
const TEMPLATES = [
  { 
    id: 'exec-summary', 
    name: 'Executive Summary', 
    description: 'High-level overview of data trends and key performance indicators.',
    icon: BarChart3,
    color: 'bg-indigo-500/10 text-indigo-500'
  },
  { 
    id: 'integrity-audit', 
    name: 'Data Integrity Audit', 
    description: 'Detailed analysis of missing values, anomalies, and schema violations.',
    icon: ShieldCheck,
    color: 'bg-emerald-500/10 text-emerald-500'
  },
  { 
    id: 'usage-trends', 
    name: 'Usage Intelligence', 
    description: 'Deep dive into how users and API clients are interacting with your data.',
    icon: FileText,
    color: 'bg-orange-500/10 text-orange-500'
  }
];
const EXPORT_HISTORY = [
  { id: 'EXP-001', name: 'Q3_Financial_Audit.pdf', status: 'Completed', date: '2024-05-15', size: '2.4 MB' },
  { id: 'EXP-002', name: 'User_Growth_May.csv', status: 'Completed', date: '2024-05-14', size: '850 KB' },
  { id: 'EXP-003', name: 'Anomalies_Log.json', status: 'Failed', date: '2024-05-12', size: '0 KB' },
  { id: 'EXP-004', name: 'Inventory_Snapshot_v2.pdf', status: 'Completed', date: '2024-05-10', size: '1.1 MB' },
];
export function ReportsPage() {
  const [isGenerating, setIsGenerating] = useState(false);
  const handleGenerate = () => {
    setIsGenerating(true);
    setTimeout(() => {
      setIsGenerating(false);
      toast.success("Report generation started", {
        description: "You will be notified once the file is ready for download."
      });
    }, 1500);
  };
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="py-8 md:py-10 lg:py-12 space-y-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1">
            <h1 className="text-3xl font-bold tracking-tight">Intelligence Reporting</h1>
            <p className="text-muted-foreground">Transform raw data into beautiful, actionable insights.</p>
          </div>
          <Button className="bg-indigo-600 hover:bg-indigo-700">
            <Plus className="w-4 h-4 mr-2" /> Custom Report
          </Button>
        </div>
        <Tabs defaultValue="templates" className="w-full">
          <TabsList className="bg-secondary/50 p-1 mb-6">
            <TabsTrigger value="templates">Report Templates</TabsTrigger>
            <TabsTrigger value="history">Export History</TabsTrigger>
          </TabsList>
          <TabsContent value="templates" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {TEMPLATES.map((template, i) => (
                <motion.div
                  key={template.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                >
                  <Card className="h-full flex flex-col hover:shadow-glow transition-all duration-300">
                    <CardHeader>
                      <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 ${template.color}`}>
                        <template.icon className="w-6 h-6" />
                      </div>
                      <CardTitle>{template.name}</CardTitle>
                      <CardDescription>{template.description}</CardDescription>
                    </CardHeader>
                    <div className="flex-1" />
                    <CardFooter className="pt-0">
                      <Dialog>
                        <DialogTrigger asChild>
                          <Button variant="outline" className="w-full group">
                            Generate <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                          </Button>
                        </DialogTrigger>
                        <DialogContent>
                          <DialogHeader>
                            <DialogTitle>Configure {template.name}</DialogTitle>
                            <DialogDescription>
                              Select parameters for your intelligence report.
                            </DialogDescription>
                          </DialogHeader>
                          <div className="grid gap-4 py-4">
                            <div className="space-y-2">
                              <label className="text-sm font-medium">Data Source</label>
                              <div className="p-3 bg-secondary/50 rounded-lg border border-border text-sm">
                                All Production Buckets
                              </div>
                            </div>
                            <div className="space-y-2">
                              <label className="text-sm font-medium">Time Range</label>
                              <div className="flex gap-2">
                                <Button variant="outline" size="sm" className="flex-1">Last 7 Days</Button>
                                <Button variant="secondary" size="sm" className="flex-1">Last 30 Days</Button>
                                <Button variant="outline" size="sm" className="flex-1">Custom</Button>
                              </div>
                            </div>
                          </div>
                          <DialogFooter>
                            <Button variant="ghost" onClick={() => {}}>Cancel</Button>
                            <Button 
                              onClick={handleGenerate} 
                              disabled={isGenerating}
                              className="bg-indigo-600 hover:bg-indigo-700"
                            >
                              {isGenerating ? "Processing..." : "Start Generation"}
                            </Button>
                          </DialogFooter>
                        </DialogContent>
                      </Dialog>
                    </CardFooter>
                  </Card>
                </motion.div>
              ))}
            </div>
          </TabsContent>
          <TabsContent value="history">
            <Card className="border-border/40 overflow-hidden">
              <Table>
                <TableHeader className="bg-muted/50">
                  <TableRow>
                    <TableHead>Report Name</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Date Generated</TableHead>
                    <TableHead>Size</TableHead>
                    <TableHead className="text-right">Action</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {EXPORT_HISTORY.map((item) => (
                    <TableRow key={item.id} className="hover:bg-muted/30 transition-colors">
                      <TableCell className="font-medium flex items-center gap-3">
                        <div className="p-2 rounded bg-secondary/50">
                          <History className="w-4 h-4 text-muted-foreground" />
                        </div>
                        {item.name}
                      </TableCell>
                      <TableCell>
                        <Badge className={
                          item.status === 'Completed' 
                            ? 'bg-emerald-500/10 text-emerald-500 border-none' 
                            : 'bg-rose-500/10 text-rose-500 border-none'
                        }>
                          {item.status}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-muted-foreground">{item.date}</TableCell>
                      <TableCell className="text-muted-foreground text-sm">{item.size}</TableCell>
                      <TableCell className="text-right">
                        <Button variant="ghost" size="icon" disabled={item.status !== 'Completed'}>
                          <Download className="w-4 h-4" />
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}