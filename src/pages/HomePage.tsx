import React from 'react';
import { TrendingUp, Database, Users, Activity, ArrowUpRight, ArrowDownRight, Clock, Sparkles } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { Badge } from "@/components/ui/badge";
import { motion } from "framer-motion";
import { useNexusStore } from "@/lib/store";
const MOCK_CHART_DATA = [
  { name: 'Mon', value: 4000 }, { name: 'Tue', value: 3000 }, { name: 'Wed', value: 2000 },
  { name: 'Thu', value: 2780 }, { name: 'Fri', value: 1890 }, { name: 'Sat', value: 2390 }, { name: 'Sun', value: 3490 },
];
export function HomePage() {
  const datasets = useNexusStore(s => s.datasets);
  const totalStorage = datasets.length * 1.2; // Simulating logic
  return (
    <div className="space-y-8">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="relative overflow-hidden rounded-3xl bg-slate-950 p-8 md:p-10 text-white shadow-2xl border border-white/10">
        <div className="absolute inset-0 bg-gradient-mesh opacity-30 animate-pulse" />
        <div className="relative z-10 space-y-4 max-w-2xl">
          <Badge className="bg-indigo-500/20 text-indigo-300 border-indigo-500/30 py-1 px-3">
            <Sparkles className="w-3 h-3 mr-1" /> Nexus Intelligence Active
          </Badge>
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight">System Overview</h1>
          <p className="text-slate-400 text-lg">
            Processing <span className="font-bold text-white">{datasets.length} data silos</span>. 
            Real-time edge analysis is currently monitoring {MOCK_CHART_DATA[MOCK_CHART_DATA.length - 1].value} events.
          </p>
        </div>
      </motion.div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
        {[
          { label: "Total Ingested", value: `${totalStorage.toFixed(1)} GB`, icon: Database, color: "text-blue-500" },
          { label: "Active Nodes", value: "1,284", icon: Activity, color: "text-emerald-500" },
          { label: "Intelligence Sync", value: "98%", icon: Sparkles, color: "text-indigo-500" },
          { label: "Edge Latency", value: "18ms", icon: TrendingUp, color: "text-orange-500" },
        ].map((stat, i) => (
          <motion.div key={i} initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: i * 0.1 }}>
            <Card className="hover:shadow-glow transition-all duration-300 border-border/40 bg-card/50 backdrop-blur-sm">
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">{stat.label}</CardTitle>
                <stat.icon className={`h-4 w-4 ${stat.color}`} />
              </CardHeader>
              <CardContent><div className="text-2xl font-bold">{stat.value}</div></CardContent>
            </Card>
          </motion.div>
        ))}
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-2 border-border/40 bg-card/50">
          <CardHeader><CardTitle>Ingestion Velocity</CardTitle></CardHeader>
          <CardContent className="h-[300px] w-full pt-4">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={MOCK_CHART_DATA}>
                <defs><linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor="#4f46e5" stopOpacity={0.3}/><stop offset="95%" stopColor="#4f46e5" stopOpacity={0}/></linearGradient></defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#88888820" />
                <XAxis dataKey="name" stroke="#888888" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="#888888" fontSize={12} tickLine={false} axisLine={false} />
                <Tooltip contentStyle={{ backgroundColor: 'hsl(var(--card))', borderRadius: '8px', border: '1px solid hsl(var(--border))' }} />
                <Area type="monotone" dataKey="value" stroke="#4f46e5" fill="url(#colorValue)" strokeWidth={2} />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
        <Card className="border-border/40 bg-card/50 overflow-hidden">
          <CardHeader><CardTitle className="flex items-center gap-2"><Clock className="w-4 h-4" /> Live Ingestion Feed</CardTitle></CardHeader>
          <CardContent>
            <div className="space-y-4">
              {datasets.slice(0, 5).map((d) => (
                <div key={d.id} className="flex items-start gap-4">
                  <div className="mt-1 h-2 w-2 rounded-full bg-indigo-500 animate-pulse" />
                  <div className="flex-1 space-y-1">
                    <p className="text-xs font-medium truncate">{d.name}</p>
                    <p className="text-[10px] text-muted-foreground">{d.status} • {d.lastModified}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}