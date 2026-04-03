
"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { optimizeSocialMediaContent, AIContentOptimizationOutput } from "@/ai/flows/ai-content-optimization"
import { Sparkles, Calendar, Clock, Image as ImageIcon, CheckCircle2, Loader2, Send, Smartphone, Twitter, Instagram, Linkedin, Facebook, Video } from "lucide-react"
import { useToast } from "@/hooks/use-toast"
import { cn } from "@/lib/utils"

export default function ContentHub() {
  const { toast } = useToast()
  const [content, setContent] = useState("")
  const [platform, setPlatform] = useState<string>("twitter")
  const [optimizing, setOptimizing] = useState(false)
  const [optimizedData, setOptimizedData] = useState<AIContentOptimizationOutput | null>(null)

  const handleOptimize = async () => {
    if (!content) {
      toast({ title: "Content required", description: "Please enter some content to optimize.", variant: "destructive" })
      return
    }

    setOptimizing(true)
    try {
      const result = await optimizeSocialMediaContent({ content, platform: platform as any })
      setOptimizedData(result)
      toast({ title: "Optimization complete!", description: "AI has suggested improvements for your post." })
    } catch (error) {
      toast({ title: "Optimization failed", description: "Something went wrong while connecting to the engine.", variant: "destructive" })
    } finally {
      setOptimizing(false)
    }
  }

  const getPlatformIcon = (p: string) => {
    switch (p) {
      case "twitter": return <Twitter className="h-4 w-4" />;
      case "instagram": return <Instagram className="h-4 w-4" />;
      case "linkedin": return <Linkedin className="h-4 w-4" />;
      case "tiktok": return <Video className="h-4 w-4" />;
      default: return <Facebook className="h-4 w-4" />;
    }
  }

  return (
    <div className="space-y-8 max-w-7xl mx-auto">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h2 className="text-3xl font-headline font-bold mb-2">Content Engine</h2>
          <p className="text-muted-foreground">Draft, optimize, and schedule your social media presence with AI.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Editor Side */}
        <div className="lg:col-span-7 space-y-6">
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

          {optimizedData && (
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
             </CardContent>
           </Card>
          )}
        </div>

        {/* Live Preview Side */}
        <div className="lg:col-span-5">
          <div className="sticky top-24 space-y-6">
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-sm font-bold uppercase tracking-widest text-muted-foreground">Mobile Preview</h3>
              <div className="flex gap-1">
                <div className="h-2 w-2 rounded-full bg-green-500" />
                <span className="text-[10px] font-bold text-muted-foreground uppercase">Live Rendering</span>
              </div>
            </div>

            <div className="relative mx-auto w-full max-w-[300px] aspect-[9/18] bg-black rounded-[3rem] border-[8px] border-zinc-800 shadow-2xl overflow-hidden ring-1 ring-white/10">
              {/* Notch */}
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-24 h-6 bg-zinc-800 rounded-b-2xl z-20" />
              
              <div className="h-full w-full bg-background p-4 pt-10 flex flex-col">
                <div className="flex items-center gap-3 mb-4">
                  <div className="h-10 w-10 rounded-full bg-gradient-to-br from-primary to-accent" />
                  <div className="flex-1">
                    <div className="h-3 w-20 bg-white/10 rounded mb-1" />
                    <div className="h-2 w-12 bg-white/5 rounded" />
                  </div>
                  {getPlatformIcon(platform)}
                </div>

                <div className="flex-1 space-y-4">
                  {optimizedData ? (
                    <div className="animate-in fade-in slide-in-from-bottom-2 duration-500">
                      <p className="text-sm font-medium mb-3">"{optimizedData.optimizedHeadline}"</p>
                      <p className="text-xs text-muted-foreground leading-relaxed">
                        {content || "Drafting your next viral moment..."}
                      </p>
                      <div className="flex flex-wrap gap-1 mt-3">
                        {optimizedData.suggestedHashtags.map(tag => (
                          <span key={tag} className="text-[10px] text-primary font-bold">{tag}</span>
                        ))}
                      </div>
                    </div>
                  ) : (
                    <div className="space-y-3 opacity-20">
                      <div className="h-4 w-full bg-white/10 rounded" />
                      <div className="h-4 w-3/4 bg-white/10 rounded" />
                      <div className="h-4 w-full bg-white/10 rounded" />
                    </div>
                  )}
                  
                  <div className="aspect-square w-full bg-white/5 rounded-xl border border-white/5 flex items-center justify-center">
                    <ImageIcon className="h-8 w-8 text-white/10" />
                  </div>
                </div>

                <div className="mt-4 pt-4 border-t border-white/5 flex justify-between items-center text-muted-foreground">
                  <div className="flex gap-4">
                    <div className="h-4 w-4 bg-white/10 rounded-full" />
                    <div className="h-4 w-4 bg-white/10 rounded-full" />
                    <div className="h-4 w-4 bg-white/10 rounded-full" />
                  </div>
                  <div className="h-4 w-10 bg-white/10 rounded" />
                </div>
              </div>
            </div>

            <Button className="w-full bg-accent text-white hover:bg-accent/90 glow-accent font-bold py-6" disabled={!optimizedData}>
              <Send className="h-4 w-4 mr-2" />
              Finalize & Schedule
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
