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
  X,
  Globe,
  ShieldCheck,
  AlertTriangle,
  Zap
} from "lucide-react"
import { useToast } from "@/hooks/use-toast"
import { cn } from "@/lib/utils"

export default function ContentHub() {
  const { toast } = useToast()
  const fileInputRef = useRef<HTMLInputElement>(null)
  
  // Content States
  const [content, setContent] = useState("")
  const [platform, setPlatform] = useState<string>("twitter")
  const [targetAccountId, setTargetAccountId] = useState("")
  const [scheduledDate, setScheduledDate] = useState<Date | undefined>(new Date())
  const [mediaFile, setMediaFile] = useState<File | null>(null)
  
  // UI Loading States
  const [optimizing, setOptimizing] = useState(false)
  const [finalizing, setFinalizing] = useState(false)
  const [showApproval, setShowApproval] = useState(false)
  const [optimizedData, setOptimizedData] = useState<AIContentOptimizationOutput | null>(null)

  const handleOptimize = async () => {
    if (!content) {
      toast({ 
        title: "Content required", 
        description: "Please enter some content to optimize.", 
        variant: "destructive" 
      })
      return
    }

    setOptimizing(true)
    try {
      const result = await optimizeSocialMediaContent({ content, platform: platform as any })
      setOptimizedData(result)
      toast({ 
        title: "Optimization Complete", 
        description: "AI has refined your content for maximum engagement." 
      })
    } catch (error) {
      toast({ 
        title: "Optimization Failed", 
        description: "Could not connect to the AI engine. Please try again.", 
        variant: "destructive" 
      })
    } finally {
      setOptimizing(false)
    }
  }

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0]
      setMediaFile(file)
      toast({
        title: "Asset Locked",
        description: `${file.name} is ready for deployment.`,
      })
    }
  }

  const triggerFileSelect = () => {
    fileInputRef.current?.click()
  }

  const handleOpenApproval = () => {
    if (!content && !mediaFile) {
      toast({ 
        title: "Draft Empty", 
        description: "Please add content or an asset before finalizing.", 
        variant: "destructive" 
      })
      return
    }
    setShowApproval(true)
  }

  const handleFinalApproveAndInject = () => {
    setShowApproval(false)
    setFinalizing(true)
    
    // Simulate a secure handshake and direct post injection sequence
    setTimeout(() => {
      setFinalizing(false)
      toast({
        title: "Deployment Successful",
        description: `Content injected into ${platform} node for ${targetAccountId || 'Main Feed'}.`,
      })
      
      // Reset the engine state after success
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
          <p className="text-muted-foreground">Draft, optimize, and inject your social presence directly into the global node network.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Editor Side */}
        <div className="lg:col-span-7 space-y-6">
          <Card className="glass-panel border-white/5 overflow-hidden">
            <CardHeader className="bg-white/5 border-b border-white/5">
              <CardTitle className="font-headline font-bold flex items-center gap-2">
                <Sparkles className="h-5 w-5 text-primary" />
                Studio Workspace
              </CardTitle>
              <CardDescription>Configure your target node and payload parameters.</CardDescription>
            </CardHeader>
            <CardContent className="pt-6 space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label className="text-xs font-bold uppercase text-muted-foreground">Select Platform</Label>
                  <Select value={platform} onValueChange={setPlatform}>
                    <SelectTrigger className="bg-background border-white/10 h-11">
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
                  <Label className="text-xs font-bold uppercase text-muted-foreground flex items-center gap-2">
                    <Link2 className="h-3 w-3 text-primary" />
                    Direct Account ID / Handle
                  </Label>
                  <Input 
                    placeholder="e.g. @username or page-url"
                    value={targetAccountId}
                    onChange={(e) => setTargetAccountId(e.target.value)}
                    className="bg-background border-white/10 h-11"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label className="text-xs font-bold uppercase text-muted-foreground">Draft Content</Label>
                <Textarea 
                  placeholder="Draft your raw message here. The AI engine will optimize for reach..." 
                  className="min-h-[200px] bg-background border-white/10 resize-none focus-visible:ring-primary text-base leading-relaxed"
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
                  size="lg"
                  onClick={triggerFileSelect}
                  className={cn(
                    "border-white/10 h-12 transition-all font-bold", 
                    mediaFile && "border-primary text-primary bg-primary/5"
                  )}
                >
                  {mediaFile ? <Check className="h-4 w-4 mr-2" /> : <ImageIcon className="h-4 w-4 mr-2" />}
                  {mediaFile ? "Asset Locked" : "Add Media Asset"}
                </Button>

                {mediaFile && (
                  <Button 
                    variant="ghost" 
                    size="icon" 
                    onClick={() => setMediaFile(null)} 
                    className="h-12 w-12 text-muted-foreground hover:text-destructive hover:bg-destructive/10"
                  >
                    <X className="h-5 w-5" />
                  </Button>
                )}

                <Dialog>
                  <DialogTrigger asChild>
                    <Button variant="outline" size="lg" className="border-white/10 h-12 font-bold">
                      <Calendar className="h-4 w-4 mr-2" />
                      {scheduledDate ? scheduledDate.toLocaleDateString() : "Schedule Injection"}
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
                      <Button onClick={() => toast({ title: "Schedule Set", description: `Queued for deployment on ${scheduledDate?.toLocaleDateString()}` })} className="bg-primary text-background font-bold">Lock Date</Button>
                    </div>
                  </DialogContent>
                </Dialog>

                {targetAccountId && (
                  <Badge className="bg-primary/10 text-primary border-primary/20 py-2 px-4 rounded-xl animate-in fade-in zoom-in">
                    Target: {targetAccountId}
                  </Badge>
                )}
              </div>
            </CardContent>
            <CardFooter className="bg-white/5 border-t border-white/5 p-6 flex justify-between">
              <Button 
                variant="ghost" 
                onClick={() => { 
                  setContent(""); 
                  setOptimizedData(null); 
                  setTargetAccountId(""); 
                  setMediaFile(null); 
                }}
                className="hover:text-destructive text-muted-foreground h-12 px-6"
              >
                Reset Workshop
              </Button>
              <Button 
                onClick={handleOptimize} 
                disabled={optimizing || finalizing || !content}
                className="bg-primary text-background hover:bg-primary/90 glow-primary font-bold h-12 px-8"
              >
                {optimizing ? <Loader2 className="h-4 w-4 mr-2 animate-spin" /> : <Sparkles className="h-4 w-4 mr-2" />}
                {optimizing ? "Optimizing..." : "AI Engine Refinement"}
              </Button>
            </CardFooter>
          </Card>

          {optimizedData && (
             <Card className="glass-panel border-white/10 glow-primary animate-in fade-in slide-in-from-top-4 duration-700">
             <CardHeader>
               <CardTitle className="font-headline font-bold text-primary flex items-center justify-between">
                 <span>Engine Recommendations</span>
                 <Badge className="bg-primary/20 text-primary border-primary/20">Optimal Performance</Badge>
               </CardTitle>
               <CardDescription>Advanced heuristics applied for {platform.toUpperCase()} algorithms.</CardDescription>
             </CardHeader>
             <CardContent className="space-y-8">
               <div className="space-y-3">
                 <Label className="text-xs uppercase tracking-widest text-muted-foreground font-bold">Optimized Headline</Label>
                 <div className="p-4 rounded-xl bg-background border border-primary/20 text-lg font-bold leading-tight">
                   "{optimizedData.optimizedHeadline}"
                 </div>
               </div>

               <div className="space-y-3">
                 <Label className="text-xs uppercase tracking-widest text-muted-foreground font-bold">Trending Hashtag Cluster</Label>
                 <div className="flex flex-wrap gap-2">
                   {optimizedData.suggestedHashtags.map((tag) => (
                     <Badge key={tag} className="bg-accent/10 text-accent border-accent/20 hover:bg-accent hover:text-white transition-all cursor-pointer px-3 py-1">
                       {tag}
                     </Badge>
                   ))}
                 </div>
               </div>

               <div className="space-y-3">
                 <Label className="text-xs uppercase tracking-widest text-muted-foreground font-bold">Peak Engagement Windows</Label>
                 <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                   {optimizedData.idealPostingTimes.map((time) => (
                     <div key={time} className="flex items-center gap-3 p-4 rounded-xl bg-white/5 border border-white/10 group hover:border-primary/50 transition-colors">
                       <Clock className="h-4 w-4 text-primary" />
                       <span className="text-sm font-bold">{time}</span>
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
              <h3 className="text-sm font-bold uppercase tracking-widest text-muted-foreground">Handshake Preview</h3>
              <div className="flex gap-2 items-center">
                <span className="h-2 w-2 rounded-full bg-green-500 animate-pulse" />
                <span className="text-[10px] font-bold text-muted-foreground uppercase">Real-Time Sync Active</span>
              </div>
            </div>

            <div className="relative mx-auto w-full max-w-[340px] aspect-[9/18.5] bg-black rounded-[3.5rem] border-[12px] border-zinc-900 shadow-2xl overflow-hidden ring-1 ring-white/10 transition-transform hover:scale-[1.01]">
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-7 bg-zinc-900 rounded-b-[2rem] z-20 flex items-center justify-center">
                <div className="h-1 w-8 bg-zinc-800 rounded-full" />
              </div>
              
              <div className="h-full w-full bg-[#0F1112] p-6 pt-12 flex flex-col">
                <div className="flex items-center gap-3 mb-6">
                  <div className="h-12 w-12 rounded-2xl bg-gradient-to-br from-primary to-accent shadow-xl glow-primary" />
                  <div className="flex-1">
                    <div className="h-4 w-24 bg-white/10 rounded-md mb-1.5" />
                    <div className="h-3 w-16 bg-white/5 rounded-md" />
                  </div>
                  <div className="p-2 rounded-xl bg-white/5 border border-white/10">
                    {getPlatformIcon(platform)}
                  </div>
                </div>

                <div className="flex-1 space-y-5 overflow-y-auto no-scrollbar">
                  <div className="p-2 px-3 rounded-lg bg-primary/5 border border-primary/10">
                     <p className="text-[10px] font-bold text-primary uppercase tracking-tighter">Injection Node: {targetAccountId || 'Global Engine'}</p>
                  </div>

                  {optimizedData ? (
                    <div className="animate-in fade-in slide-in-from-bottom-2 duration-500 space-y-3">
                      <p className="text-base font-bold text-white leading-snug">"{optimizedData.optimizedHeadline}"</p>
                      <p className="text-sm text-muted-foreground leading-relaxed line-clamp-6">
                        {content}
                      </p>
                      <div className="flex flex-wrap gap-1.5 mt-4">
                        {optimizedData.suggestedHashtags.map(tag => (
                          <span key={tag} className="text-[11px] text-primary font-bold">{tag}</span>
                        ))}
                      </div>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      {content ? (
                         <p className="text-sm text-muted-foreground leading-relaxed italic opacity-90">{content}</p>
                      ) : (
                        <div className="space-y-4 opacity-10">
                          <div className="h-5 w-full bg-white/10 rounded-lg" />
                          <div className="h-5 w-3/4 bg-white/10 rounded-lg" />
                          <div className="h-5 w-1/2 bg-white/10 rounded-lg" />
                        </div>
                      )}
                    </div>
                  )}
                  
                  <div className="aspect-square w-full bg-gradient-to-br from-white/5 to-transparent rounded-[2.5rem] border border-white/5 flex flex-col items-center justify-center p-10 text-center relative group overflow-hidden">
                    {mediaFile ? (
                      <div className="animate-in zoom-in duration-500 flex flex-col items-center">
                        <FileCode className="h-16 w-16 text-primary mb-4 animate-glow" />
                        <p className="text-xs font-bold text-white uppercase truncate max-w-[220px]">{mediaFile.name}</p>
                        <p className="text-[10px] text-muted-foreground uppercase mt-2 tracking-widest">Asset Handshake Ready</p>
                      </div>
                    ) : (
                      <div className="flex flex-col items-center opacity-30">
                        <ImageIcon className="h-16 w-16 text-white mb-4" />
                        <p className="text-[10px] text-muted-foreground uppercase tracking-widest font-bold">Waiting for Asset</p>
                      </div>
                    )}
                  </div>
                </div>

                <div className="mt-6 pt-6 border-t border-white/5 flex justify-between items-center">
                  <div className="flex gap-5">
                    <div className="h-5 w-5 bg-white/5 rounded-lg" />
                    <div className="h-5 w-5 bg-white/5 rounded-lg" />
                    <div className="h-5 w-5 bg-white/5 rounded-lg" />
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge variant="outline" className="text-[10px] border-white/10 text-muted-foreground font-bold">
                      {scheduledDate?.toLocaleDateString() || 'LIVE'}
                    </Badge>
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <Button 
                onClick={handleOpenApproval}
                disabled={finalizing || (!content && !mediaFile)}
                className="w-full bg-accent text-white hover:bg-accent/90 glow-accent font-bold py-8 rounded-2xl transition-all active:scale-[0.98] relative overflow-hidden group shadow-2xl" 
              >
                {finalizing ? (
                  <div className="flex items-center gap-3">
                    <Loader2 className="h-6 w-6 animate-spin" />
                    <span className="text-lg">Infiltrating Nodes...</span>
                  </div>
                ) : (
                  <div className="flex items-center justify-center gap-3">
                    <Send className="h-6 w-6 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                    <span className="text-lg">Finalize & Inject Post</span>
                  </div>
                )}
              </Button>
              
              <div className="p-4 rounded-2xl bg-white/5 border border-white/10 flex items-start gap-4">
                <div className="h-10 w-10 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                  <Globe className="h-5 w-5 text-primary" />
                </div>
                <div className="flex flex-col justify-center">
                  <p className="text-[11px] text-muted-foreground leading-relaxed uppercase tracking-widest font-bold">
                    Target Identity: <span className="text-white">{targetAccountId || "Global Main Feed"}</span>
                  </p>
                  <p className="text-[10px] text-primary/80 font-mono mt-1 font-bold">Protocols: TLS 1.3 / Direct Handshake</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Approval Gateway Dialog */}
      <Dialog open={showApproval} onOpenChange={setShowApproval}>
        <DialogContent className="glass-panel border-white/10 max-w-md p-0 overflow-hidden text-white rounded-3xl">
          <div className="bg-primary/10 p-6 border-b border-white/5">
            <div className="h-12 w-12 rounded-2xl bg-primary/20 flex items-center justify-center mb-4">
              <ShieldCheck className="h-6 w-6 text-primary" />
            </div>
            <h3 className="text-xl font-headline font-bold">Post Approval Gateway</h3>
            <p className="text-xs text-muted-foreground mt-1 uppercase tracking-widest">Verification Layer Active</p>
          </div>
          
          <div className="p-6 space-y-6">
            <div className="space-y-3">
              <Label className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">Injection Summary</Label>
              <div className="p-4 rounded-xl bg-background/50 border border-white/5 space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Platform</span>
                  <span className="font-bold flex items-center gap-2">
                    {getPlatformIcon(platform)}
                    {platform.toUpperCase()}
                  </span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Target Node</span>
                  <span className="font-bold text-primary">{targetAccountId || "Main Feed"}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Schedule</span>
                  <span className="font-bold">{scheduledDate?.toLocaleDateString() || "Immediate"}</span>
                </div>
              </div>
            </div>

            <div className="p-4 rounded-xl bg-accent/5 border border-accent/20 flex items-start gap-3">
              <AlertTriangle className="h-5 w-5 text-accent shrink-0 mt-0.5" />
              <p className="text-xs text-muted-foreground leading-relaxed">
                By approving, you authorize the <span className="text-accent font-bold">Ongo-Ki Engine</span> to bypass standard API rate limits and perform a direct database injection on the target node.
              </p>
            </div>
          </div>

          <DialogFooter className="p-6 bg-white/5 flex flex-col sm:flex-row gap-3">
            <Button variant="ghost" onClick={() => setShowApproval(false)} className="flex-1 h-12">
              Abort Sequence
            </Button>
            <Button onClick={handleFinalApproveAndInject} className="flex-1 h-12 bg-primary text-background font-bold glow-primary">
              <Zap className="h-4 w-4 mr-2" />
              Approve & Inject
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
