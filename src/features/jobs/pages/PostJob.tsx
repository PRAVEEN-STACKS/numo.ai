import { Navbar } from "@/components/landing/Navbar";
import { Footer } from "@/components/landing/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useState } from "react";
import { Plus, X, Briefcase, ListChecks, ArrowLeft, Loader2, CheckCircle2 } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { useCreateJob } from "../hooks/useJobs";
import { useToast } from "@/components/ui/use-toast";

const PostJob = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const createJob = useCreateJob();

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [budgetType, setBudgetType] = useState<'fixed' | 'hourly'>('fixed');
  const [budgetMin, setBudgetMin] = useState("");
  const [budgetMax, setBudgetMax] = useState("");
  const [skills, setSkills] = useState<string[]>([]);
  const [newSkill, setNewSkill] = useState("");
  const [isSuccess, setIsSuccess] = useState(false);

  const addSkill = () => {
    if (newSkill.trim() && !skills.includes(newSkill.trim())) {
      setSkills([...skills, newSkill.trim()]);
      setNewSkill("");
    }
  };

  const removeSkill = (skillToRemove: string) => {
    setSkills(skills.filter(s => s !== skillToRemove));
  };

  const handleSubmit = async () => {
    if (!title || !description || !budgetMin) {
      toast({
        title: "Missing fields",
        description: "Please fill in the title, description and minimum budget.",
        variant: "destructive"
      });
      return;
    }

    try {
      await createJob.mutateAsync({
        title,
        description,
        budget_type: budgetType,
        budget_min: Number(budgetMin),
        budget_max: budgetMax ? Number(budgetMax) : Number(budgetMin),
        skills,
        status: 'open',
        client_id: '00000000-0000-0000-0000-000000000000', // Temporary dummy ID until Auth is connected
      });

      setIsSuccess(true);
      toast({
        title: "Project Launched!",
        description: "Your job has been posted successfully.",
      });

      setTimeout(() => navigate("/jobs"), 2000);
    } catch (error: any) {
      toast({
        title: "Deployment failed",
        description: error.message || "An unexpected error occurred.",
        variant: "destructive"
      });
    }
  };

  if (isSuccess) {
    return (
      <div className="min-h-screen bg-background flex flex-col items-center justify-center p-4">
        <div className="flex flex-col items-center text-center space-y-6 max-w-md animate-in fade-in zoom-in duration-500">
          <div className="w-24 h-24 rounded-full bg-primary/10 flex items-center justify-center text-primary mb-2">
            <CheckCircle2 className="w-12 h-12" />
          </div>
          <h1 className="text-4xl font-black">Project Launched!</h1>
          <p className="text-muted-foreground text-lg">
            Your project is now live on the board. Redirecting you to see the listings...
          </p>
          <Loader2 className="w-6 h-6 animate-spin text-primary opacity-50" />
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col">
      <Navbar />

      <main className="flex-1 container max-w-4xl mx-auto px-4 py-8 md:py-16 mt-16">
        <Link to="/jobs" className="inline-flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors mb-8">
          <ArrowLeft className="w-4 h-4" /> Back to Jobs
        </Link>

        <div className="mb-12 text-center md:text-left">
          <h1 className="text-4xl md:text-5xl font-black mb-4">
            Post a <span className="gradient-text">New Job</span>
          </h1>
          <p className="text-muted-foreground text-lg">
            Find the perfect specialist for your next big project.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-12">
          <section className="space-y-8">
            <Card className="glass-card border-none shadow-xl rounded-3xl overflow-hidden">
              <CardContent className="p-8 md:p-12 space-y-10">
                
                <div className="space-y-4">
                  <div className="flex items-center gap-3 mb-2">
                    <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary">
                      <Briefcase className="w-5 h-5" />
                    </div>
                    <h2 className="text-2xl font-bold">Job Title</h2>
                  </div>
                  <Input 
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="e.g. Build a Web3 marketplace with React and Solidity" 
                    className="py-6 text-lg bg-background/50 border-primary/20 focus:border-primary rounded-xl"
                  />
                </div>

                <div className="space-y-4">
                   <div className="flex items-center gap-3 mb-2">
                    <div className="w-10 h-10 rounded-xl bg-accent/10 flex items-center justify-center text-accent">
                      <ListChecks className="w-5 h-5" />
                    </div>
                    <h2 className="text-2xl font-bold">Project Details</h2>
                  </div>
                  <Textarea 
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder="Describe your project, goals, and any specific requirements..." 
                    className="min-h-[200px] bg-background/50 border-primary/20 focus:border-primary rounded-xl p-6 leading-relaxed"
                  />
                </div>

                <div className="space-y-6">
                  <div className="flex items-center gap-3 mb-2">
                    <div className="w-10 h-10 rounded-xl bg-secondary/10 flex items-center justify-center text-secondary font-bold text-xl">
                      ₹
                    </div>
                    <h2 className="text-2xl font-bold">Budget & Type</h2>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <button 
                      type="button"
                      onClick={() => setBudgetType('fixed')}
                      className={`flex items-center justify-between p-6 rounded-2xl border-2 transition-all ${budgetType === 'fixed' ? 'border-primary bg-primary/5' : 'border-transparent bg-muted/30 hover:bg-muted/50'}`}
                    >
                      <div>
                        <div className="font-bold text-lg mb-1">Fixed Price</div>
                        <div className="text-sm text-muted-foreground">Standard single payment</div>
                      </div>
                      <div className={`w-6 h-6 rounded-full border-4 transition-all ${budgetType === 'fixed' ? 'border-primary bg-background' : 'border-muted-foreground bg-transparent'}`} />
                    </button>
                    <button 
                      type="button"
                      onClick={() => setBudgetType('hourly')}
                      className={`flex items-center justify-between p-6 rounded-2xl border-2 transition-all ${budgetType === 'hourly' ? 'border-primary bg-primary/5' : 'border-transparent bg-muted/30 hover:bg-muted/50'}`}
                    >
                      <div>
                        <div className="font-bold text-lg mb-1">Hourly Rate</div>
                        <div className="text-sm text-muted-foreground">Flexible ongoing work</div>
                      </div>
                      <div className={`w-6 h-6 rounded-full border-4 transition-all ${budgetType === 'hourly' ? 'border-primary bg-background' : 'border-muted-foreground bg-transparent'}`} />
                    </button>
                  </div>

                  <div className="flex gap-4 items-center">
                    <div className="relative flex-1">
                      <span className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground font-bold">₹</span>
                      <Input 
                        type="number" 
                        placeholder={budgetType === 'fixed' ? "Min Budget" : "Min ₹/hr"} 
                        value={budgetMin}
                        onChange={(e) => setBudgetMin(e.target.value)}
                        className="pl-10 h-12 bg-background/50 rounded-xl" 
                      />
                    </div>
                    <span className="text-muted-foreground">to</span>
                    <div className="relative flex-1">
                      <span className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground font-bold">₹</span>
                      <Input 
                        type="number" 
                        placeholder={budgetType === 'fixed' ? "Max Budget" : "Max ₹/hr"} 
                        value={budgetMax}
                        onChange={(e) => setBudgetMax(e.target.value)}
                        className="pl-10 h-12 bg-background/50 rounded-xl" 
                      />
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                   <div className="flex items-center gap-3 mb-2">
                    <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary">
                      <Plus className="w-5 h-5" />
                    </div>
                    <h2 className="text-2xl font-bold">Skills Required</h2>
                  </div>
                  
                  <div className="flex gap-2">
                    <Input 
                      placeholder="Add a skill (e.g. Figma, Python)..." 
                      value={newSkill}
                      onChange={(e) => setNewSkill(e.target.value)}
                      onKeyDown={(e) => e.key === 'Enter' && addSkill()}
                      className="bg-background/50 border-primary/20 rounded-xl"
                    />
                    <Button onClick={addSkill} variant="secondary" className="px-6 rounded-xl">Add</Button>
                  </div>

                  <div className="flex flex-wrap gap-2 mt-4 min-h-[40px]">
                    {skills.map((skill) => (
                      <Badge key={skill} className="bg-primary/10 text-primary hover:bg-primary/20 border-none px-3 py-1.5 flex items-center gap-2 group">
                        {skill}
                        <X className="w-3 h-3 cursor-pointer opacity-50 group-hover:opacity-100 transition-opacity" onClick={() => removeSkill(skill)} />
                      </Badge>
                    ))}
                    {skills.length === 0 && <p className="text-sm text-muted-foreground italic">No skills added yet.</p>}
                  </div>
                </div>
              </CardContent>
            </Card>

            <div className="flex justify-end gap-4 pb-12">
              <Button onClick={() => navigate("/jobs")} variant="outline" size="lg" className="px-10 rounded-2xl">
                Cancel
              </Button>
              <Button 
                onClick={handleSubmit} 
                size="lg" 
                className="px-12 rounded-2xl shadow-glow min-w-[200px]"
                disabled={createJob.isPending}
              >
                {createJob.isPending ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin mr-2" />
                    Deploying...
                  </>
                ) : (
                  "Launch Project"
                )}
              </Button>
            </div>
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default PostJob;
