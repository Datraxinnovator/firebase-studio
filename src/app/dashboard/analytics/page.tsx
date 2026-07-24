
"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  LineChart, 
  Line,
  PieChart,
  Pie,
  Cell,
  AreaChart,
  Area
} from "recharts"
import { Globe, Shield, Zap, TrendingUp, Users, Clock, RefreshCw, Activity } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { useToast } from "@/hooks/use-toast"

const countryData = [
  { name: "USA", value: 45 },
  { name: "Germany", value: 15 },
  { name: "UK", value: 12 },
  { name: "Japan", value: 10 },
  { name: "Other", value: 18 },
]

const COLORS = ['hsl(var(--primary))', 'hsl(var(--accent))', '#3b82f6', '#10b981', '#f59e0b']

const generateActivityData = () => [
  { time: "00:00", active: Math.floor(Math.random() * 500) + 200 },
  { time: "04:00", active: Math.floor(Math.random() * 500) + 150 },
  { time: "08:00", active: Math.floor(Math.random() * 1000) + 800 },
  { time: "12:00", active: Math.floor(Math.random() * 1000) + 1200 },
  { time: "16:00", active: Math.floor(Math.random() * 1000) + 1500 },
  { time: "20:00", active: Math.floor(Math.random() * 500) + 900 },
]

export default function AnalyticsDeepDive() {
  const { toast } = useToast()
  const [activityData, setActivityData] = useState<any[]>([])
  const [isRefreshing, setIsRefreshing] = useState(false)

  useEffect(() => {
    setActivityData(generateActivityData())
    
    // Auto-refresh data every 30 seconds
    const interval = setInterval(() => {
      setActivityData(generateActivityData())
    }, 30000)
    
    return () => clearInterval(interval)
  }, [])

  const handleRefresh = () => {
    setIsRefreshing(true)
    setTimeout(() => {
      setActivityData(generateActivityData())
      setIsRefreshing(false)
      toast({
        title: "Heuristics Re-Synchronized",
        description: "Latest engine data has been pulled from all global edge nodes.",
      })
    }, 1200)
  }

  return (
    <div className="space-y-8 max-w-7xl mx-auto">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h2 className="text-3xl font-headline font-bold mb-2">Deep Analytics</h2>
          <p className="text-muted-foreground">Advanced heuristics and geographic distribution data.</p>
        </div>
        <div className="flex gap-2">
          <Button 
            variant="outline" 
            size="lg" 
            className="border-white/10 bg-white/5 h-12 font-bold"
            onClick={handleRefresh}
            disabled={isRefreshing}
          >
            <RefreshCw className={cn("h-4 w-4 mr-2", isRefreshing && "animate-spin")} />
            {isRefreshing ? "Syncing..." : "Sync Engine Data"}
          </Button>
          <div className="px-6 py-2 rounded-xl bg-primary/10 border border-primary/20 text-xs font-bold text-primary flex items-center gap-3">
            <span className="h-2 w-2 rounded-full bg-primary animate-pulse" />
            LIVE HEURISTIC STREAM
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-2 glass-panel border-white/5">
          <CardHeader>
            <CardTitle className="font-headline font-bold flex items-center gap-2">
              <Activity className="h-5 w-5 text-primary" />
              Hourly Node Velocity
            </CardTitle>
            <CardDescription>Global engine load over a 24-hour cycle</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-[350px] w-full mt-4">
              {activityData.length > 0 ? (
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={activityData}>
                    <defs>
                      <linearGradient id="colorActive" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="hsl(var(--primary))" stopOpacity={0.3}/>
                        <stop offset="95%" stopColor="hsl(var(--primary))" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#ffffff10" vertical={false} />
                    <XAxis dataKey="time" stroke="#ffffff40" fontSize={12} tickLine={false} axisLine={false} />
                    <YAxis stroke="#ffffff40" fontSize={12} tickLine={false} axisLine={false} />
                    <Tooltip 
                      contentStyle={{ backgroundColor: '#191B1C', borderColor: '#ffffff10', borderRadius: '12px', padding: '12px' }}
                    />
                    <Area 
                      type="monotone" 
                      dataKey="active" 
                      stroke="hsl(var(--primary))" 
                      fillOpacity={1} 
                      fill="url(#colorActive)" 
                      strokeWidth={4}
                    />
                  </AreaChart>
                </ResponsiveContainer>
              ) : (
                <div className="h-full w-full flex items-center justify-center text-muted-foreground italic">
                  Establishing secure handshake...
                </div>
              )}
            </div>
          </CardContent>
        </Card>

        <Card className="glass-panel border-white/5">
          <CardHeader>
            <CardTitle className="font-headline font-bold flex items-center gap-2">
              <Globe className="h-5 w-5 text-accent" />
              Geo-Distribution
            </CardTitle>
            <CardDescription>Audience density by global region</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-[300px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={countryData}
                    cx="50%"
                    cy="50%"
                    innerRadius={70}
                    outerRadius={100}
                    paddingAngle={8}
                    dataKey="value"
                  >
                    {countryData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} stroke="none" />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="space-y-4 mt-6">
              {countryData.map((country, i) => (
                <div key={country.name} className="flex items-center justify-between text-xs p-2 rounded-lg bg-white/5 border border-white/5">
                  <div className="flex items-center gap-3">
                    <div className="h-2 w-2 rounded-full" style={{ backgroundColor: COLORS[i % COLORS.length] }} />
                    <span className="font-bold">{country.name}</span>
                  </div>
                  <span className="text-muted-foreground font-mono">{country.value}%</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { label: "Auth Requests", value: "842K", icon: Shield, trend: "up", color: "text-primary" },
          { label: "Node Health", value: "99.9%", icon: Activity, trend: "stable", color: "text-accent" },
          { label: "New Connects", value: "1,204", icon: Users, trend: "up", color: "text-primary" },
          { label: "Avg Response", value: "18ms", icon: Clock, trend: "down", color: "text-accent" },
        ].map((stat, i) => (
          <Card key={i} className="glass-panel border-white/5 transition-all hover:translate-y-[-5px] hover:border-primary/20 cursor-pointer">
            <CardContent className="pt-6">
              <div className="flex items-center gap-4">
                <div className="p-3 rounded-xl bg-white/5">
                  <stat.icon className={cn("h-6 w-6", stat.color)} />
                </div>
                <div>
                  <p className="text-[10px] text-muted-foreground font-bold uppercase tracking-widest">{stat.label}</p>
                  <p className="text-2xl font-bold">{stat.value}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
