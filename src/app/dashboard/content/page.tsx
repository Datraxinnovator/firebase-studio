"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { optimizeSocialMediaContent, AIContentOptimizationOutput } from "@/ai/flows/ai-content-optimization"
import { Sparkles, Calendar, Clock, Image as ImageIcon, CheckCircle2, Loader2, Send } from "lucide-react"
import { useToast } from "@/hooks/use-toast"

export default function ContentHub() {
  const { toast } = useToast()
  const [content, setContent] = useState("")
  const [platform, setPlatform] = useState<any>("twitter")
  const [optimizing, setOptimizing] = useState(false)
  const [optimizedData, setOptimizedData] = useState<AIContentOptimizationOutput | null>(null)

  const handleOptimize = async () => {
    if (!content) {
      toast({ title: "Content required", description: "Please enter some content to optimize.", variant: "destructive" })
      return
    }

    setOptimizing(true)
    try {
      const result = await optimizeSocialMediaContent({ content, platform })
      setOptimizedData(result)
      toast({ title: "Optimization complete!", description: "AI has suggested improvements for your post." })
    } catch (error) {
      toast({ title: "Optimization failed", description: "Something went wrong while connecting to the engine.", variant: "destructive" })
    } finally {
      setOptimizing(false)
    }
  }

  return (
    <div className="space-y-8 max-w-7xl mx-auto">
      <div>
        <h2 className="text-3xl font-headline font-bold mb-2">Content Engine</h2>
        <p className="text-muted-foreground">Draft, optimize, and schedule your social media presence.</p>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
        {/* Editor Side */}
        <div className="space-y-6">
          <Card className="glass-panel border-white/5 overflow-hidden">
            <CardHeader className="bg-white/5">
              <CardTitle className="font-headline font-bold flex items-center gap-2">
                <Sparkles className="h-5 w-5 text-primary" />
                Draft Post
              </CardTitle>
              <CardDescription>Input your raw content ideas here.</CardDescription>
            </CardHeader>
            <CardContent className="pt-6 space-y-4">
              <div className="space-y-2">
                <Label>Select Platform</Label>
                <Select value={platform} onValueChange={setPlatform}>
                  <SelectTrigger className="bg-background border-white/10">
                    <SelectValue placeholder="Select a platform" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="twitter">Twitter (X)</SelectItem>
                    <SelectItem value="instagram">Instagram</SelectItem>
                    <SelectItem value="linkedin">LinkedIn</SelectItem>
                    <SelectItem value="facebook">Facebook</SelectItem>
                    <SelectItem value="tiktok">TikTok</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label>Your Message</Label>
                <Textarea 
                  placeholder="What's on your mind? The AI engine will refine this." 
                  className="min-h-[200px] bg-background border-white/10 resize-none focus-visible:ring-primary"
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                />
              </div>
              <div className="flex items-center gap-4">
                <Button variant="outline" size="sm" className="border-white/10">
                  <ImageIcon className="h-4 w-4 mr-2" /> Add Media
                </Button>
                <Button variant="outline" size="sm" className="border-white/10">
                  <Calendar className="h-4 w-4 mr-2" /> Schedule
                </Button>
              </div>
            </CardContent>
            <CardFooter className="bg-white/5 flex justify-between">
              <Button 
                variant="ghost" 
                onClick={() => { setContent(""); setOptimizedData(null); }}
                className="hover:text-destructive"
              >
                Clear
              </Button>
              <Button 
                onClick={handleOptimize} 
                disabled={optimizing}
                className="bg-primary text-background hover:bg-primary/90 glow-primary font-bold"
              >
                {optimizing ? <Loader2 className="h-4 w-4 mr-2 animate-spin" /> : <Sparkles className="h-4 w-4 mr-2" />}
                {optimizing ? "Optimizing..." : "Optimize with AI"}
              </Button>
            </CardFooter>
          </Card>

          <Card className="glass-panel border-white/5 opacity-60">
            <CardHeader>
              <CardTitle className="text-sm uppercase tracking-widest text-muted-foreground font-bold">Upcoming Posts</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {[
                  { date: "Tomorrow, 10:00 AM", platform: "Instagram", status: "Scheduled" },
                  { date: "Wednesday, 2:00 PM", platform: "LinkedIn", status: "Reviewing" },
                ].map((post, i) => (
                  <div key={i} className="flex items-center justify-between p-3 rounded-lg bg-white/5 border border-white/5">
                    <div className="flex items-center gap-3">
                      <div className="h-8 w-8 rounded bg-primary/20 flex items-center justify-center">
                        <Clock className="h-4 w-4 text-primary" />
                      </div>
                      <div>
                        <p className="text-sm font-semibold">{post.date}</p>
                        <p className="text-xs text-muted-foreground">{post.platform}</p>
                      </div>
                    </div>
                    <Badge variant="outline" className="border-white/10">{post.status}</Badge>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Results Side */}
        <div className="space-y-6">
          {optimizedData ? (
            <>
              <Card className="glass-panel border-white/10 glow-primary transition-all duration-500">
                <CardHeader>
                  <CardTitle className="font-headline font-bold text-primary flex items-center justify-between">
                    <span>AI Recommendations</span>
                    <Badge className="bg-primary/20 text-primary border-primary/20">Optimized</Badge>
                  </CardTitle>
                  <CardDescription>Engineered for maximum reach on {platform}.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-8">
                  <div className="space-y-3">
                    <Label className="text-xs uppercase tracking-widest text-muted-foreground font-bold">Refined Headline</Label>
                    <div className="p-4 rounded-xl bg-background border border-primary/20 text-lg font-medium">
                      "{optimizedData.optimizedHeadline}"
                    </div>
                  </div>

                  <div className="space-y-3">
                    <Label className="text-xs uppercase tracking-widest text-muted-foreground font-bold">Trending Hashtags</Label>
                    <div className="flex flex-wrap gap-2">
                      {optimizedData.suggestedHashtags.map((tag) => (
                        <Badge key={tag} className="bg-accent/10 text-accent border-accent/20 hover:bg-accent hover:text-white transition-colors cursor-pointer">
                          {tag}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-3">
                    <Label className="text-xs uppercase tracking-widest text-muted-foreground font-bold">Ideal Posting Times</Label>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {optimizedData.idealPostingTimes.map((time) => (
                        <div key={time} className="flex items-center gap-3 p-3 rounded-lg bg-white/5 border border-white/10">
                          <Clock className="h-4 w-4 text-primary" />
                          <span className="text-sm font-medium">{time}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="p-4 rounded-xl bg-primary/5 border border-primary/10">
                    <Label className="text-xs uppercase tracking-widest text-primary font-bold mb-2 block">Engagement Prediction</Label>
                    <p className="text-sm leading-relaxed">{optimizedData.engagementPrediction}</p>
                  </div>
                </CardContent>
                <CardFooter>
                  <Button className="w-full bg-accent text-white hover:bg-accent/90 glow-accent font-bold py-6">
                    <Send className="h-4 w-4 mr-2" />
                    Finalize & Schedule
                  </Button>
                </CardFooter>
              </Card>
            </>
          ) : (
            <div className="h-full min-h-[400px] flex flex-col items-center justify-center p-8 text-center glass-panel rounded-2xl border-white/5 border-dashed border-2">
              <div className="h-16 w-16 rounded-full bg-white/5 flex items-center justify-center mb-4">
                <Sparkles className="h-8 w-8 text-muted-foreground/30" />
              </div>
              <h3 className="text-xl font-headline font-bold mb-2">Awaiting Analysis</h3>
              <p className="text-muted-foreground max-w-xs">
                Fill in your draft on the left and hit "Optimize with AI" to see the magic happen.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}