"use client"

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  AreaChart, 
  Area 
} from "recharts"
import { Users, TrendingUp, Zap, MousePointer2 } from "lucide-react"

const engagementData = [
  { name: "Mon", reach: 4000, engagement: 2400 },
  { name: "Tue", reach: 3000, engagement: 1398 },
  { name: "Wed", reach: 2000, engagement: 9800 },
  { name: "Thu", reach: 2780, engagement: 3908 },
  { name: "Fri", reach: 1890, engagement: 4800 },
  { name: "Sat", reach: 2390, engagement: 3800 },
  { name: "Sun", reach: 3490, engagement: 4300 },
]

const stats = [
  { label: "Total Reach", value: "2.4M", change: "+12.5%", icon: Users, color: "text-primary" },
  { label: "Engagement Rate", value: "4.82%", change: "+2.1%", icon: TrendingUp, color: "text-accent" },
  { label: "Active Nodes", value: "18", change: "Stable", icon: Zap, color: "text-primary" },
  { label: "Click Through", value: "12.4K", change: "+5.4%", icon: MousePointer2, color: "text-accent" },
]

export default function DashboardOverview() {
  return (
    <div className="space-y-8 max-w-7xl mx-auto">
      <div>
        <h2 className="text-3xl font-headline font-bold mb-2">System Overview</h2>
        <p className="text-muted-foreground">Real-time performance metrics for your Ongo-Ki ecosystem.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat) => (
          <Card key={stat.label} className="glass-panel border-white/5">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between mb-4">
                <div className={`p-2 rounded-lg bg-white/5 ${stat.color}`}>
                  <stat.icon className="h-5 w-5" />
                </div>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-green-500/10 text-green-500">
                  {stat.change}
                </span>
              </div>
              <div>
                <p className="text-sm text-muted-foreground font-medium">{stat.label}</p>
                <h3 className="text-2xl font-bold mt-1">{stat.value}</h3>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-2 glass-panel border-white/5">
          <CardHeader>
            <CardTitle className="font-headline font-bold text-xl">Engagement Velocity</CardTitle>
            <CardDescription>Visualizing cross-platform interaction trends</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-[300px] w-full mt-4">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={engagementData}>
                  <defs>
                    <linearGradient id="colorReach" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="hsl(var(--primary))" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="hsl(var(--primary))" stopOpacity={0}/>
                    </linearGradient>
                    <linearGradient id="colorEngage" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="hsl(var(--accent))" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="hsl(var(--accent))" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#ffffff10" vertical={false} />
                  <XAxis 
                    dataKey="name" 
                    stroke="#ffffff40" 
                    fontSize={12} 
                    tickLine={false} 
                    axisLine={false} 
                  />
                  <YAxis 
                    stroke="#ffffff40" 
                    fontSize={12} 
                    tickLine={false} 
                    axisLine={false}
                    tickFormatter={(value) => `${value}`}
                  />
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#191B1C', borderColor: '#ffffff10', borderRadius: '8px' }}
                    itemStyle={{ fontSize: '12px' }}
                  />
                  <Area 
                    type="monotone" 
                    dataKey="reach" 
                    stroke="hsl(var(--primary))" 
                    fillOpacity={1} 
                    fill="url(#colorReach)" 
                    strokeWidth={3}
                  />
                  <Area 
                    type="monotone" 
                    dataKey="engagement" 
                    stroke="hsl(var(--accent))" 
                    fillOpacity={1} 
                    fill="url(#colorEngage)" 
                    strokeWidth={3}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        <Card className="glass-panel border-white/5">
          <CardHeader>
            <CardTitle className="font-headline font-bold text-xl">Platform Distribution</CardTitle>
            <CardDescription>Where your audience is most active</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-6 mt-4">
              {[
                { name: "Instagram", value: 45, color: "bg-primary" },
                { name: "Twitter (X)", value: 25, color: "bg-accent" },
                { name: "LinkedIn", value: 15, color: "bg-blue-400" },
                { name: "TikTok", value: 15, color: "bg-purple-400" },
              ].map((platform) => (
                <div key={platform.name} className="space-y-2">
                  <div className="flex justify-between text-xs font-medium">
                    <span>{platform.name}</span>
                    <span className="text-muted-foreground">{platform.value}%</span>
                  </div>
                  <div className="h-2 w-full bg-white/5 rounded-full overflow-hidden">
                    <div 
                      className={`h-full ${platform.color} transition-all duration-1000`} 
                      style={{ width: `${platform.value}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-8 pt-8 border-t border-white/5">
              <div className="flex items-center gap-4 p-4 rounded-xl bg-accent/5 border border-accent/10">
                <div className="h-10 w-10 rounded-lg bg-accent/20 flex items-center justify-center">
                  <TrendingUp className="text-accent h-6 w-6" />
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-widest text-accent">Optimization Tip</p>
                  <p className="text-sm font-medium">TikTok engagement is up 12% this week. Consider more video content.</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}