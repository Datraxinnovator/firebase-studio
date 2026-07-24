
"use client"

import { useState, useRef } from "react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogFooter } from "@/components/ui/dialog"
import { Calendar as CalendarComponent } from "@/components/ui/calendar"
import { optimizeSocialMediaContent, AIContentOptimizationOutput } from "@/ai/flows/ai-content-optimization"
import { 
  Sparkles, 
  Calendar, 
  Clock, 
  Image as ImageIcon, 
  Loader2, 
  Send, 
  Twitter, 
  Instagram, 
  Linkedin, 
  Facebook, 
  Video,
  Link2,
  Check,
  FileCode,
  X
} from "lucide-react"
import { useToast } from "@/hooks/use-toast"
import { cn } from "@/lib/utils"

export default function ContentHub() {
  const { toast } = useToast()
  const fileInputRef = useRef<HTMLInputElement>(null)
  const [content, setContent] = useState("")
  const [platform, setPlatform] = useState<string>("twitter")
  const [optimizing, setOptimizing] = useState(false)
  const [finalizing, setFinalizing] = useState(false)
  const [optimizedData, setOptimizedData] = useState<AIContentOptimizationOutput | null>(null)
  
  // States
  const [targetAccountId, setTargetAccountId] = useState("")
  const [scheduledDate, setScheduledDate] = useState<Date | undefined>(new Date())
  const [mediaFile, setMediaFile] = useState<File | null>(null)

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

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0]
      setMediaFile(file)
      toast({
        title: "Asset Selected",
        description: `${file.name} has been queued and optimized for deployment.`,
      })
    }
  }

  const triggerFileSelect = () => {
    fileInputRef.current?.click()
  }

  const handleFinalize = () => {
    if (!content && !mediaFile) {
      toast({ title: "Draft Empty", description: "Please add some content or media before posting.", variant: "destructive" })
      return
    }

    setFinalizing(true)
    // Simulate engine injection sequence
    setTimeout(() => {
      setFinalizing(false)
      toast({
        title: "Handshake Successful",
        description: `Your content has been directly injected into the ${platform} node for ${targetAccountId || 'Main Feed'}.`,
      })
      // Clear the hub for next project
      setContent("")
      setOptimizedData(null)
      setTargetAccountId("")
      setMediaFile(null)
      setScheduledDate(new Date())
    }, 2500)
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
    <div className="space-y-8 max-w-7xl mx-auto pb-20">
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
              <CardDescription>Input your raw content ideas and link your target feed.</CardDescription>
            </CardHeader>
            <CardContent className="pt-6 space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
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
                  <Label className="flex items-center gap-2">
                    <Link2 className="h-3 w-3 text-primary" />
                    Direct Account ID / Handle
                  </Label>
                  <Input 
                    placeholder="e.g. @username or project-id"
                    value={targetAccountId}
                    onChange={(e) => setTargetAccountId(e.target.value)}
                    className="bg-background border-white/10"
                  />
                </div>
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

              <div className="flex flex-wrap items-center gap-3">
                <input 
                  type="file" 
                  className="hidden" 
                  ref={fileInputRef} 
                  onChange={handleFileChange}
                  accept="image/*,video/*"
                />
                
                <Button 
                  variant="outline" 
                  size="sm" 
                  onClick={triggerFileSelect}
                  className={cn("border-white/10 transition-all", mediaFile && "border-primary text-primary bg-primary/5")}
                >
                  {mediaFile ? <Check className="h-4 w-4 mr-2" /> : <ImageIcon className="h-4 w-4 mr-2" />}
                  {mediaFile ? "Asset Locked" : "Add Media"}
                </Button>

                {mediaFile && (
                  <Button variant="ghost" size="sm" onClick={() => setMediaFile(null)} className="h-8 w-8 p-0 text-muted-foreground hover:text-destructive">
                    <X className="h-4 w-4" />
                  </Button>
                )}

                <Dialog>
                  <DialogTrigger asChild>
                    <Button variant="outline" size="sm" className="border-white/10">
                      <Calendar className="h-4 w-4 mr-2" />
                      {scheduledDate ? scheduledDate.toLocaleDateString() : "Schedule"}
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="glass-panel border-white/10 p-0 overflow-hidden w-auto text-white">
                    <CalendarComponent 
                      mode="single"
                      selected={scheduledDate}
                      onSelect={setScheduledDate}
                      className="bg-card"
                    />
                    <div className="p-4 border-t border-white/5 flex justify-end">
                      <Button onClick={() => toast({ title: "Date Set", description: `Queued for ${scheduledDate?.toLocaleDateString()}` })} className="bg-primary text-background font-bold">Save Schedule</Button>
                    </div>
                  </DialogContent>
                </Dialog>

                {targetAccountId && (
                  <Badge variant="outline" className="border-primary/20 text-primary py-1 px-3 animate-in fade-in zoom-in">
                    Target: {targetAccountId}
                  </Badge>
                )}
              </div>
            </CardContent>
            <CardFooter className="bg-white/5 flex justify-between">
              <Button 
                variant="ghost" 
                onClick={() => { setContent(""); setOptimizedData(null); setTargetAccountId(""); setMediaFile(null); }}
                className="hover:text-destructive text-muted-foreground"
              >
                Clear Hub
              </Button>
              <Button 
                onClick={handleOptimize} 
                disabled={optimizing || finalizing}
                className="bg-primary text-background hover:bg-primary/90 glow-primary font-bold"
              >
                {optimizing ? <Loader2 className="h-4 w-4 mr-2 animate-spin" /> : <Sparkles className="h-4 w-4 mr-2" />}
                {optimizing ? "Refining..." : "AI Optimize"}
              </Button>
            </CardFooter>
          </Card>

          {optimizedData && (
             <Card className="glass-panel border-white/10 glow-primary animate-in fade-in slide-in-from-top-4 duration-700">
             <CardHeader>
               <CardTitle className="font-headline font-bold text-primary flex items-center justify-between">
                 <span>Engine Recommendation</span>
                 <Badge className="bg-primary/20 text-primary border-primary/20">Active</Badge>
               </CardTitle>
               <CardDescription>Optimized for maximum interaction on {platform.toUpperCase()}.</CardDescription>
             </CardHeader>
             <CardContent className="space-y-8">
               <div className="space-y-3">
                 <Label className="text-xs uppercase tracking-widest text-muted-foreground font-bold">Refined Headline</Label>
                 <div className="p-4 rounded-xl bg-background border border-primary/20 text-lg font-medium">
                   "{optimizedData.optimizedHeadline}"
                 </div>
               </div>

               <div className="space-y-3">
                 <Label className="text-xs uppercase tracking-widest text-muted-foreground font-bold">High-Reach Hashtags</Label>
                 <div className="flex flex-wrap gap-2">
                   {optimizedData.suggestedHashtags.map((tag) => (
                     <Badge key={tag} className="bg-accent/10 text-accent border-accent/20 hover:bg-accent hover:text-white transition-colors cursor-pointer">
                       {tag}
                     </Badge>
                   ))}
                 </div>
               </div>

               <div className="space-y-3">
                 <Label className="text-xs uppercase tracking-widest text-muted-foreground font-bold">Sync Schedule Heuristics</Label>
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
              <h3 className="text-sm font-bold uppercase tracking-widest text-muted-foreground">Live Feed Handshake</h3>
              <div className="flex gap-1 items-center">
                <span className="h-2 w-2 rounded-full bg-green-500 animate-pulse" />
                <span className="text-[10px] font-bold text-muted-foreground uppercase">Direct Link Active</span>
              </div>
            </div>

            <div className="relative mx-auto w-full max-w-[320px] aspect-[9/18] bg-black rounded-[3rem] border-[8px] border-zinc-800 shadow-2xl overflow-hidden ring-1 ring-white/10 transition-transform hover:scale-[1.01]">
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-24 h-6 bg-zinc-800 rounded-b-2xl z-20" />
              
              <div className="h-full w-full bg-background p-4 pt-10 flex flex-col">
                <div className="flex items-center gap-3 mb-4">
                  <div className="h-10 w-10 rounded-full bg-gradient-to-br from-primary to-accent shadow-lg" />
                  <div className="flex-1">
                    <div className="h-3 w-20 bg-white/10 rounded mb-1" />
                    <div className="h-2 w-12 bg-white/5 rounded" />
                  </div>
                  <div className="p-1.5 rounded-lg bg-white/5 border border-white/10">
                    {getPlatformIcon(platform)}
                  </div>
                </div>

                <div className="flex-1 space-y-4 overflow-y-auto no-scrollbar">
                  <div className="p-1 px-2 rounded-md bg-primary/10 border border-primary/20 mb-2">
                     <p className="text-[9px] font-bold text-primary uppercase tracking-tighter">Injection Target: {targetAccountId || 'Global Nexus'}</p>
                  </div>

                  {optimizedData ? (
                    <div className="animate-in fade-in slide-in-from-bottom-2 duration-500">
                      <p className="text-sm font-bold mb-2">"{optimizedData.optimizedHeadline}"</p>
                      <p className="text-xs text-muted-foreground leading-relaxed line-clamp-4">
                        {content}
                      </p>
                      <div className="flex flex-wrap gap-1 mt-3">
                        {optimizedData.suggestedHashtags.map(tag => (
                          <span key={tag} className="text-[10px] text-primary font-bold">{tag}</span>
                        ))}
                      </div>
                    </div>
                  ) : (
                    <div className="space-y-3">
                      {content ? (
                         <p className="text-xs text-muted-foreground leading-relaxed italic opacity-80">{content}</p>
                      ) : (
                        <div className="space-y-3 opacity-20">
                          <div className="h-4 w-full bg-white/10 rounded" />
                          <div className="h-4 w-3/4 bg-white/10 rounded" />
                        </div>
                      )}
                    </div>
                  )}
                  
                  <div className="aspect-square w-full bg-gradient-to-br from-white/5 to-transparent rounded-2xl border border-white/5 flex flex-col items-center justify-center p-8 text-center relative group">
                    {mediaFile ? (
                      <div className="animate-in zoom-in duration-500 flex flex-col items-center">
                        <FileCode className="h-12 w-12 text-primary mb-3" />
                        <p className="text-[10px] font-bold text-white uppercase truncate max-w-[200px]">{mediaFile.name}</p>
                        <p className="text-[8px] text-muted-foreground uppercase mt-1">Ready for direct upload</p>
                      </div>
                    ) : (
                      <>
                        <ImageIcon className="h-12 w-12 text-white/5 mb-3" />
                        <p className="text-[10px] text-muted-foreground uppercase tracking-widest">Visual Asset Preview</p>
                      </>
                    )}
                  </div>
                </div>

                <div className="mt-4 pt-4 border-t border-white/5 flex justify-between items-center">
                  <div className="flex gap-4">
                    <div className="h-4 w-4 bg-white/10 rounded-full" />
                    <div className="h-4 w-4 bg-white/10 rounded-full" />
                    <div className="h-4 w-4 bg-white/10 rounded-full" />
                  </div>
                  <div className="flex items-center gap-1">
                    <span className="text-[10px] text-muted-foreground font-bold">{scheduledDate?.toLocaleDateString() || 'Draft'}</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <Button 
                onClick={handleFinalize}
                disabled={finalizing || (!content && !mediaFile)}
                className="w-full bg-accent text-white hover:bg-accent/90 glow-accent font-bold py-7 rounded-2xl transition-all active:scale-[0.98] relative overflow-hidden group" 
              >
                {finalizing ? (
                  <div className="flex items-center gap-2">
                    <Loader2 className="h-5 w-5 animate-spin" />
                    Injecting Node...
                  </div>
                ) : (
                  <>
                    <Send className="h-5 w-5 mr-2 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                    Finalize & Direct Post
                  </>
                )}
              </Button>
              <div className="p-4 rounded-xl bg-white/5 border border-white/10 flex items-start gap-3">
                <Link2 className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                <div className="flex flex-col">
                  <p className="text-[10px] text-muted-foreground leading-relaxed uppercase tracking-wider font-medium">
                    Engine Link: <span className="text-white font-bold">{targetAccountId || "Global Main Feed"}</span>
                  </p>
                  <p className="text-[9px] text-primary/60 font-mono mt-1">Status: Handshake Verified / {platform.toUpperCase()}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
