import React from 'react';
import { 
  Key, 
  Webhook, 
  Activity, 
  Copy, 
  RefreshCcw, 
  Plus, 
  Trash2, 
  Shield, 
  Cpu, 
  HardDrive 
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
import { Progress } from "@/components/ui/progress";
import { toast } from "sonner";
const API_KEYS = [
  { id: 1, name: "Production Gateway", key: "nexus_live_•••••••••a1b2", role: "Admin", created: "2024-01-10" },
  { id: 2, name: "Analytics Dashboard", key: "nexus_test_•••••••••x9y0", role: "Read-Only", created: "2024-03-22" },
];
const WEBHOOKS = [
  { id: 1, url: "https://api.internal.com/nexus-sync", status: true, events: ["upload.complete"] },
  { id: 2, url: "https://webhooks.slack.com/services/...", status: false, events: ["system.alert"] },
];
export function ManagementPage() {
  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
    toast.success("API Key Copied", {
      description: "The obfuscated key was copied to your clipboard."
    });
  };
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="py-8 md:py-10 lg:py-12 space-y-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b pb-6 border-border/40">
          <div className="space-y-1">
            <h1 className="text-3xl font-bold tracking-tight">Command Center</h1>
            <p className="text-muted-foreground">Manage system infrastructure, security, and integration endpoints.</p>
          </div>
        </div>
        <Tabs defaultValue="api" className="w-full">
          <TabsList className="bg-secondary/50 p-1 mb-8">
            <TabsTrigger value="api" className="gap-2"><Key className="w-3.5 h-3.5" /> API Access</TabsTrigger>
            <TabsTrigger value="webhooks" className="gap-2"><Webhook className="w-3.5 h-3.5" /> Webhooks</TabsTrigger>
            <TabsTrigger value="health" className="gap-2"><Activity className="w-3.5 h-3.5" /> System Health</TabsTrigger>
          </TabsList>
          <TabsContent value="api" className="space-y-6">
            <div className="flex justify-between items-center">
              <h2 className="text-lg font-semibold">Active Access Keys</h2>
              <Button size="sm" className="bg-indigo-600 hover:bg-indigo-700">
                <Plus className="w-4 h-4 mr-2" /> Generate New Key
              </Button>
            </div>
            <div className="grid gap-4">
              {API_KEYS.map((apiKey) => (
                <Card key={apiKey.id} className="border-border/40 bg-card/50">
                  <CardContent className="flex items-center justify-between p-6">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <p className="font-semibold">{apiKey.name}</p>
                        <Badge variant="outline" className="text-[10px]">{apiKey.role}</Badge>
                      </div>
                      <div className="flex items-center gap-2 font-mono text-xs text-muted-foreground">
                        {apiKey.key}
                        <Button variant="ghost" size="icon" className="h-6 w-6" onClick={() => handleCopy(apiKey.key)}>
                          <Copy className="h-3 w-3" />
                        </Button>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <Button variant="ghost" size="icon" className="text-muted-foreground">
                        <RefreshCcw className="h-4 w-4" />
                      </Button>
                      <Button variant="ghost" size="icon" className="text-rose-500 hover:text-rose-600">
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>
          <TabsContent value="webhooks" className="space-y-6">
            <div className="flex justify-between items-center">
              <h2 className="text-lg font-semibold">Outgoing Webhooks</h2>
              <Button size="sm" variant="outline">
                <Plus className="w-4 h-4 mr-2" /> Add Endpoint
              </Button>
            </div>
            <div className="grid gap-4">
              {WEBHOOKS.map((webhook) => (
                <Card key={webhook.id} className="border-border/40 bg-card/50">
                  <CardContent className="flex items-center justify-between p-6">
                    <div className="space-y-1 overflow-hidden">
                      <p className="font-semibold truncate">{webhook.url}</p>
                      <div className="flex gap-1.5">
                        {webhook.events.map(e => <Badge key={e} variant="secondary" className="text-[10px]">{e}</Badge>)}
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <Switch 
                        checked={webhook.status} 
                        onCheckedChange={() => toast.info("Webhook status toggled")}
                      />
                      <Button variant="ghost" size="icon" className="text-rose-500">
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>
          <TabsContent value="health" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm flex items-center gap-2">
                    <Shield className="w-4 h-4 text-emerald-500" /> Security Score
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold mb-2">98/100</div>
                  <Progress value={98} className="h-1.5" />
                </CardContent>
              </Card>
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm flex items-center gap-2">
                    <HardDrive className="w-4 h-4 text-indigo-500" /> Storage Usage
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold mb-2">42.8 GB / 1 TB</div>
                  <Progress value={4.2} className="h-1.5" />
                </CardContent>
              </Card>
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm flex items-center gap-2">
                    <Cpu className="w-4 h-4 text-orange-500" /> Edge AI Latency
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold mb-2">18.4ms</div>
                  <Progress value={15} className="h-1.5" />
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}