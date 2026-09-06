import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Clock, MapPin, Tag } from "lucide-react";

interface JobCardProps {
  id: string;
  title: string;
  description: string;
  budget: string;
  type: "Fixed" | "Hourly";
  location: string;
  skills: string[];
  postedAt: string;
}

const JobCard = ({ title, description, budget, type, location, skills, postedAt }: JobCardProps) => {
  return (
    <Card className="group hover:border-primary/50 transition-all duration-300 glass-card animate-in fade-in slide-in-from-bottom-4 duration-500">
      <CardHeader className="pb-3">
        <div className="flex justify-between items-start">
          <CardTitle className="text-xl font-bold group-hover:text-primary transition-colors cursor-pointer">
            {title}
          </CardTitle>
          <Badge variant="secondary" className="bg-primary/10 text-primary hover:bg-primary/20 border-none">
            {postedAt}
          </Badge>
        </div>
        <div className="flex flex-wrap gap-4 text-sm text-muted-foreground mt-2">
          <div className="flex items-center gap-1">
            <span className="font-bold text-primary">₹</span>
            <span className="font-medium text-foreground">{budget}</span> ({type})
          </div>
          <div className="flex items-center gap-1">
            <MapPin className="w-4 h-4" />
            {location}
          </div>
        </div>
      </CardHeader>
      <CardContent className="pb-4">
        <p className="text-muted-foreground line-clamp-3 leading-relaxed">
          {description}
        </p>
        <div className="flex flex-wrap gap-2 mt-4">
          {skills.map((skill) => (
            <Badge key={skill} variant="outline" className="text-xs font-normal">
              {skill}
            </Badge>
          ))}
        </div>
      </CardContent>
      <CardFooter className="pt-0 flex justify-between items-center">
        <div />
        <div className="flex gap-2">
          <Button variant="outline" size="sm" className="hover:bg-primary/5">
            Save
          </Button>
          <Button size="sm" className="shadow-lg hover:shadow-primary/20">
            Submit Proposal
          </Button>
        </div>
      </CardFooter>
    </Card>
  );
};

export default JobCard;
