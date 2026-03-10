import React from 'react';
import { 
  TrendingUp, 
  Database, 
  Users, 
  Activity, 
  ArrowUpRight, 
  ArrowDownRight,
  Clock,
  Sparkles
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer 
} from 'recharts';
import { Badge } from "@/components/ui/badge";
const MOCK_CHART_DATA = [
  { name: 'Mon', value: 4000 },
  { name: 'Tue', value: 3000 },
  { name: 'Wed', value: 2000 },
  { name: 'Thu', value: 2780 },
  { name: 'Fri', value: 1890 },
  { name: 'Sat', value: 2390 },
  { name: 'Sun', value: 3490 },
];
const STATS = [
  { label: "Total Ingested", value: "24.8 GB", trend: "+12.5%", icon: Database, color: "text-blue-500" },
  { label: "Active Queries", value: "1,284", trend: "+3.2%", icon: Activity, color: "text-emerald-500" },
  { label: "Nexus Users", value: "482", trend: "-0.4%", icon: Users, color: "text-indigo-500" },
  { label: "Avg Latency", value: "42ms", trend: "-8.1%", icon: TrendingUp, color: "text-orange-500" },
];
const RECENT_ACTIVITY = [
  { id: 1, type: "Upload", item: "Q3_Revenue_Report.csv", user: "Sarah J.", time: "2m ago" },
  { id: 2, type: "Query", item: "SELECT * FROM users WHERE status='active'", user: "Nexus Bot", time: "15m ago" },
  { id: 3, type: "Export", item: "Inventory_Snapshot.pdf", user: "Michael R.", time: "1h ago" },
  { id: 4, type: "Alert", item: "Storage limit reached for Bucket A", user: "System", time: "2h ago" },
];
export function HomePage() {
  return (
    <div className="space-y-8">
      {/* Hero Welcome */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-indigo-600 to-purple-700 p-8 md:p-10 text-white shadow-2xl">
        <div className="relative z-10 space-y-4 max-w-2xl">
          <Badge className="bg-white/20 hover:bg-white/30 text-white border-none py-1 px-3">
            <Sparkles className="w-3 h-3 mr-1" /> System Operational
          </Badge>
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight">Welcome back, Alex</h1>
          <p className="text-indigo-100 text-lg">
            Nexus Intelligence has processed <span className="font-bold text-white">1,248 new data points</span> since your last login. 
            The AI Assistant is ready for your queries.
          </p>
        </div>
        <div className="absolute -right-20 -top-20 w-80 h-80 bg-white/10 rounded-full blur-3xl" />
        <div className="absolute -right-10 bottom-0 w-64 h-64 bg-indigo-500/20 rounded-full blur-3xl" />
      </div>
      {/* Metric Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
        {STATS.map((stat, i) => (
          <Card key={i} className="hover:shadow-glow transition-all duration-300 group border-border/40">
            <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
              <CardTitle className="text-sm font-medium text-muted-foreground">{stat.label}</CardTitle>
              <div className={`p-2 rounded-lg bg-secondary group-hover:bg-primary/10 transition-colors`}>
                <stat.icon className={`h-4 w-4 ${stat.color}`} />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stat.value}</div>
              <p className={`text-xs flex items-center mt-1 ${stat.trend.startsWith('+') ? 'text-emerald-500' : 'text-rose-500'}`}>
                {stat.trend.startsWith('+') ? <ArrowUpRight className="w-3 h-3 mr-1" /> : <ArrowDownRight className="w-3 h-3 mr-1" />}
                {stat.trend} from last week
              </p>
            </CardContent>
          </Card>
        ))}
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Chart */}
        <Card className="lg:col-span-2 border-border/40">
          <CardHeader>
            <CardTitle>Data Ingestion Volume</CardTitle>
            <CardDescription>7-day rolling window of data processed through the edge gateway.</CardDescription>
          </CardHeader>
          <CardContent className="h-[300px] w-full pt-4">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={MOCK_CHART_DATA}>
                <defs>
                  <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#4f46e5" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#4f46e5" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#88888820" />
                <XAxis dataKey="name" stroke="#888888" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="#888888" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(value) => `${value}`} />
                <Tooltip 
                  contentStyle={{ backgroundColor: 'hsl(var(--card))', borderRadius: '8px', border: '1px solid hsl(var(--border))' }}
                  itemStyle={{ color: '#4f46e5' }}
                />
                <Area type="monotone" dataKey="value" stroke="#4f46e5" fillOpacity={1} fill="url(#colorValue)" strokeWidth={2} />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
        {/* Activity Feed */}
        <Card className="border-border/40">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Clock className="w-4 h-4 text-muted-foreground" /> Recent Activity
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              {RECENT_ACTIVITY.map((activity) => (
                <div key={activity.id} className="flex items-start gap-4">
                  <div className={`mt-1 h-2 w-2 rounded-full ${
                    activity.type === 'Upload' ? 'bg-blue-500' : 
                    activity.type === 'Query' ? 'bg-emerald-500' : 'bg-orange-500'
                  }`} />
                  <div className="flex-1 space-y-1">
                    <p className="text-sm font-medium leading-none">{activity.item}</p>
                    <p className="text-xs text-muted-foreground">
                      {activity.type} by {activity.user}
                    </p>
                  </div>
                  <div className="text-xs text-muted-foreground">{activity.time}</div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}