import { resumeData } from "@/lib/data";
import { FolderGit2, ArrowRight } from "lucide-react";

export default function Projects() {
  return (
    <main className="min-h-screen pt-32 pb-24 px-6 md:px-24 max-w-6xl mx-auto" data-testid="page-projects">
      <div className="mb-16">
        <h1 className="text-4xl md:text-6xl font-bold tracking-tighter mb-4">PROJECTS</h1>
        <div className="h-1 w-20 bg-primary"></div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
        {resumeData.projects.map((project, i) => (
          <div 
            key={i} 
            className="group glass-panel p-8 md:p-10 relative overflow-hidden transition-all duration-500 hover:border-primary/50 hover:bg-white/[0.02]"
          >
            <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:opacity-20 transition-opacity">
              <span className="text-6xl font-bold font-mono tracking-tighter">0{i+1}</span>
            </div>
            
            <div className="relative z-10">
              <FolderGit2 className="w-8 h-8 text-primary mb-6" />
              <h3 className="text-xl md:text-2xl font-bold mb-4">{project.title}</h3>
              <p className="text-muted-foreground leading-relaxed">
                {project.description}
              </p>
              
              <div className="mt-8 flex items-center gap-2 text-xs font-mono tracking-widest text-primary opacity-0 -translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
                VIEW DETAILS <ArrowRight className="w-3 h-3" />
              </div>
            </div>
          </div>
        ))}
      </div>
    </main>
  );
}
