import { resumeData } from "@/lib/data";
import { Trophy, Mail, Github, Linkedin, Phone } from "lucide-react";

export default function Achievements() {
  return (
    <main className="min-h-screen pt-32 pb-24 px-6 md:px-24 max-w-6xl mx-auto" data-testid="page-achievements">
      <div className="mb-16">
        <h1 className="text-4xl md:text-6xl font-bold tracking-tighter mb-4">ACHIEVEMENTS</h1>
        <div className="h-1 w-20 bg-primary"></div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        <div className="lg:col-span-2 space-y-8">
          {resumeData.achievements.map((achievement, i) => (
            <div key={i} className="flex gap-6 items-start glass-panel p-8">
              <div className="shrink-0 bg-primary/10 p-3 rounded-full">
                <Trophy className="w-6 h-6 text-primary" />
              </div>
              <p className="text-lg leading-relaxed text-muted-foreground pt-1">
                {achievement}
              </p>
            </div>
          ))}
        </div>

        <div className="space-y-8">
          <div className="glass-panel p-8">
            <h3 className="font-mono text-xs tracking-widest text-muted-foreground mb-6">CONTACT & LINKS</h3>
            
            <div className="space-y-6">
              <a href={`mailto:${resumeData.personalInfo.email}`} className="flex items-center gap-4 group">
                <div className="bg-white/5 p-2 rounded-md group-hover:bg-primary/20 transition-colors">
                  <Mail className="w-5 h-5 text-primary" />
                </div>
                <span className="text-sm md:text-base group-hover:text-primary transition-colors truncate">
                  {resumeData.personalInfo.email}
                </span>
              </a>
              
              <div className="flex items-center gap-4 group">
                <div className="bg-white/5 p-2 rounded-md group-hover:bg-primary/20 transition-colors">
                  <Phone className="w-5 h-5 text-primary" />
                </div>
                <span className="text-sm md:text-base group-hover:text-primary transition-colors">
                  {resumeData.personalInfo.phone}
                </span>
              </div>
              
              <a href={resumeData.personalInfo.linkedin} target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 group">
                <div className="bg-white/5 p-2 rounded-md group-hover:bg-primary/20 transition-colors">
                  <Linkedin className="w-5 h-5 text-primary" />
                </div>
                <span className="text-sm md:text-base group-hover:text-primary transition-colors truncate">
                  LinkedIn Profile
                </span>
              </a>
              
              <a href={resumeData.personalInfo.github} target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 group">
                <div className="bg-white/5 p-2 rounded-md group-hover:bg-primary/20 transition-colors">
                  <Github className="w-5 h-5 text-primary" />
                </div>
                <span className="text-sm md:text-base group-hover:text-primary transition-colors truncate">
                  GitHub Profile
                </span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
