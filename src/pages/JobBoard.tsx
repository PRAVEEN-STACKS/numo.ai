import { Navbar } from "@/components/landing/Navbar";
import { Footer } from "@/components/landing/Footer";
import JobCard from "@/components/marketplace/JobCard";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Search, SlidersHorizontal, MapPin, Loader2, Sparkles } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useJobs } from "@/hooks/useJobs";
import { Link } from "react-router-dom";

const FEATURED_JOBS = [
  {
    id: "f1",
    title: "Senior AI Engineer for Generative Video Startup",
    description: "We are scaling our text-to-video model and need an expert in Python and PyTorch. You will be optimizing inference times and implementing new latent diffusion techniques. High-stakes project with equity options.",
    budget: "₹1,50,000 - ₹2,50,000",
    type: "Fixed",
    location: "Bangalore / Remote",
    skills: ["Python", "PyTorch", "AI/ML", "C++"],
    postedAt: "Just now"
  },
  {
    id: "f2",
    title: "Modern SaaS Dashboard Redesign (Figma to React)",
    description: "Looking for a UI/UX-focused developer to overhaul our B2B dashboard. We have the designs in Figma; you need to implement them with pixel-perfection using Tailwind CSS and Framer Motion for smooth transitions.",
    budget: "₹85,000",
    type: "Fixed",
    location: "Chennai / Remote",
    skills: ["React", "Tailwind CSS", "Figma", "Framer Motion"],
    postedAt: "1h ago"
  },
  {
    id: "f3",
    title: "Full-stack Web3 Developer for NFT Marketplace",
    description: "Build a high-performance marketplace on Polygon. Must have deep experience with Solidity, Hardhat, and Wagmi. You will be leading the smart contract development and integrating the frontend.",
    budget: "₹4,00,000 - ₹6,00,000",
    type: "Fixed",
    location: "Hyderabad / Remote",
    skills: ["Solidity", "TypeScript", "Ethers.js", "Web3"],
    postedAt: "3h ago"
  },
  {
    id: "f4",
    title: "Mobile App Developer (React Native / Expo)",
    description: "We're launching a fitness tracking app with real-time biometric integration. Need a developer who can handle Bluetooth Low Energy (BLE) connections and complex charting.",
    budget: "₹2,500 - ₹5,000/hr",
    type: "Hourly",
    location: "Kerala / Remote",
    skills: ["React Native", "Expo", "BLE", "Node.js"],
    postedAt: "5h ago"
  },
  {
    id: "f5",
    title: "Brand Identity & Design System for AI Brand",
    description: "We need a complete visual identity for a new AI-first company. This includes logo, color palette, typography, and a comprehensive design system for web and mobile applications.",
    budget: "₹1,20,000",
    type: "Fixed",
    location: "Remote (India)",
    skills: ["Logo Design", "Branding", "Figma", "Design System"],
    postedAt: "12h ago"
  }
];

const JobBoard = () => {
  const { data: dbJobs, isLoading } = useJobs();

  // Combine DB jobs with Featured Jobs for a "full" marketplace look
  const jobs = dbJobs && dbJobs.length > 0 ? [...dbJobs, ...FEATURED_JOBS] : FEATURED_JOBS;

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col">
      <Navbar />
      
      <main className="flex-1 container max-w-7xl mx-auto px-4 py-8 md:py-12 mt-16">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-12">
          <div>
            <div className="flex items-center gap-2 mb-2">
               <span className="px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-bold uppercase tracking-wider flex items-center gap-1">
                <Sparkles className="w-3 h-3" /> Live Marketplace India
              </span>
            </div>
            <h1 className="text-4xl md:text-5xl font-black mb-2 flex items-center gap-3">
              Browse <span className="gradient-text">Work</span>
            </h1>
            <p className="text-muted-foreground text-lg">
              Explore {jobs.length + 120} open opportunities in Bangalore, Chennai, and more.
            </p>
          </div>
          <Link to="/post-job">
            <Button size="lg" className="shadow-glow px-8 rounded-2xl">
              Post a Job
            </Button>
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Filters Sidebar */}
          <section className="lg:col-span-3 space-y-8">
            <div className="glass-card p-6 rounded-2xl space-y-6">
              <div>
                <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
                  <SlidersHorizontal className="w-4 h-4" /> Filters
                </h3>
                
                <div className="space-y-4">
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Job Category</label>
                    <select className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50">
                      <option>All Categories</option>
                      <option>Development & IT</option>
                      <option>Design & Creative</option>
                      <option>Sales & Marketing</option>
                      <option>AI & Machine Learning</option>
                    </select>
                  </div>

                  <div className="space-y-2 pt-2">
                    <label className="text-sm font-medium">Location</label>
                    <div className="relative">
                      <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                      <Input placeholder="e.g. Bangalore, Chennai" className="pl-9" />
                    </div>
                  </div>
                </div>
              </div>

              <Button variant="outline" className="w-full">
                Clear All
              </Button>
            </div>

            <div className="bg-primary/5 p-6 rounded-2xl border border-primary/20">
              <h4 className="font-bold mb-2">Pro Tip</h4>
              <p className="text-sm text-muted-foreground">
                Freelancers in Hyderabad and Bangalore are seeing 40% growth this quarter!
              </p>
              <Button variant="link" className="p-0 h-auto mt-2 text-primary">
                Get Verified {"->"}
              </Button>
            </div>
          </section>

          {/* Jobs List */}
          <section className="lg:col-span-9 space-y-6">
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="relative flex-1">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                <Input placeholder="Search (e.g. React Native, Full Stack Developer)" className="pl-12 py-6 text-lg rounded-2xl border-primary/20 focus:border-primary" />
              </div>
              <Button size="lg" className="rounded-2xl px-10 shadow-md">
                Find Work
              </Button>
            </div>

            <Tabs defaultValue="best-matches" className="w-full">
              <TabsList className="bg-muted/50 p-1 rounded-xl mb-6">
                <TabsTrigger value="best-matches" className="px-6 rounded-lg data-[state=active]:bg-background">
                  Verified Jobs
                </TabsTrigger>
                <TabsTrigger value="most-recent" className="px-6 rounded-lg data-[state=active]:bg-background">
                  Most Recent
                </TabsTrigger>
                <TabsTrigger value="saved" className="px-6 rounded-lg data-[state=active]:bg-background">
                  Saved Jobs
                </TabsTrigger>
              </TabsList>

              <TabsContent value="best-matches" className="space-y-4">
                {/* Instant display of jobs with zero buffering */}
                {jobs.map((job: any) => (
                  <JobCard 
                    key={job.id} 
                    id={job.id}
                    title={job.title}
                    description={job.description}
                    budget={job.budget_min ? (job.budget_type === 'fixed' ? `₹${job.budget_min.toLocaleString('en-IN')} - ₹${job.budget_max.toLocaleString('en-IN')}` : `₹${job.budget_min.toLocaleString('en-IN')}/hr`) : job.budget}
                    type={job.budget_type ? (job.budget_type === 'fixed' ? 'Fixed' : 'Hourly') : job.type}
                    location={job.location || "Remote"}
                    skills={job.skills || []}
                    postedAt={job.postedAt || "New"}
                  />
                ))}
                
                {jobs.length === 0 && !isLoading && (
                   <div className="glass-card p-10 rounded-2xl text-center">
                    <p className="font-bold mb-2">No jobs found</p>
                    <p className="text-muted-foreground">Be the first to post a new project!</p>
                    <Link to="/post-job" className="inline-block mt-4">
                      <Button variant="outline">Post a Job</Button>
                    </Link>
                  </div>
                )}
              </TabsContent>
            </Tabs>
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default JobBoard;
