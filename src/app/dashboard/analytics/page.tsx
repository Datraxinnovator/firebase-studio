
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
  LineChart, 
  Line,
  PieChart,
  Pie,
  Cell
} from "recharts"
import { Globe, Shield, Zap, TrendingUp, Users, Clock } from "lucide-react"

const countryData = [
  { name: "USA", value: 45 },
  { name: "Germany", value: 15 },
  { name: "UK", value: 12 },
  { name: "Japan", value: 10 },
  { name: "Other", value: 18 },
]

const COLORS = ['hsl(var(--primary))', 'hsl(var(--accent))', '#3b82f6', '#10b981', '#f59e0b']

const activityData = [
  { time: "00:00", active: 200 },
  { time: "04:00", active: 150 },
  { time: "08:00", active: 800 },
  { time: "12:00", active: 1200 },
  { time: "16:00", active: 1500 },
  { time: "20:00", active: 900 },
]

export default function AnalyticsDeepDive() {
  return (
    <div className="space-y-8 max-w-7xl mx-auto">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h2 className="text-3xl font-headline font-bold mb-2">Deep Analytics</h2>
          <p className="text-muted-foreground">Advanced heuristics and geographic distribution data.</p>
        </div>
        <div className="flex gap-2">
          <div className="px-4 py-2 rounded-lg bg-white/5 border border-white/10 text-xs font-bold text-primary">
            REAL-TIME DATA STREAM
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-2 glass-panel border-white/5">
          <CardHeader>
            <CardTitle className="font-headline font-bold flex items-center gap-2">
              <TrendingUp className="h-5 w-5 text-primary" />
              Hourly Active Users
            </CardTitle>
            <CardDescription>Global system load over a 24-hour cycle</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-[350px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={activityData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#ffffff10" vertical={false} />
                  <XAxis dataKey="time" stroke="#ffffff40" fontSize={12} tickLine={false} axisLine={false} />
                  <YAxis stroke="#ffffff40" fontSize={12} tickLine={false} axisLine={false} />
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#191B1C', borderColor: '#ffffff10', borderRadius: '8px' }}
                  />
                  <Line 
                    type="monotone" 
                    dataKey="active" 
                    stroke="hsl(var(--primary))" 
                    strokeWidth={4} 
                    dot={{ fill: 'hsl(var(--primary))', r: 4 }}
                    activeDot={{ r: 8, strokeWidth: 0 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        <Card className="glass-panel border-white/5">
          <CardHeader>
            <CardTitle className="font-headline font-bold flex items-center gap-2">
              <Globe className="h-5 w-5 text-accent" />
              Geo-Distribution
            </CardTitle>
            <CardDescription>Audience density by region</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-[300px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={countryData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={100}
                    paddingAngle={5}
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
            <div className="space-y-3 mt-4">
              {countryData.map((country, i) => (
                <div key={country.name} className="flex items-center justify-between text-xs">
                  <div className="flex items-center gap-2">
                    <div className="h-2 w-2 rounded-full" style={{ backgroundColor: COLORS[i % COLORS.length] }} />
                    <span className="font-medium">{country.name}</span>
                  </div>
                  <span className="text-muted-foreground">{country.value}%</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { label: "Auth Requests", value: "842K", icon: Shield, trend: "up" },
          { label: "Node Health", value: "99.9%", icon: Zap, trend: "stable" },
          { label: "New Connects", value: "1,204", icon: Users, trend: "up" },
          { label: "Avg Response", value: "24ms", icon: Clock, trend: "down" },
        ].map((stat, i) => (
          <Card key={i} className="glass-panel border-white/5">
            <CardContent className="pt-6">
              <div className="flex items-center gap-4">
                <div className="p-3 rounded-xl bg-white/5">
                  <stat.icon className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground font-bold uppercase tracking-widest">{stat.label}</p>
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
