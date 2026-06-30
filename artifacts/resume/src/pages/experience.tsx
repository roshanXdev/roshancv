import { resumeData } from "@/lib/data";
import { Terminal, Database, Code2 } from "lucide-react";

export default function Experience() {
  return (
    <main className="min-h-screen pt-32 pb-24 px-6 md:px-24 max-w-6xl mx-auto" data-testid="page-experience">
      <div className="mb-16">
        <h1 className="text-4xl md:text-6xl font-bold tracking-tighter mb-4">EXPERIENCE</h1>
        <div className="h-1 w-20 bg-primary"></div>
      </div>

      <div className="space-y-16">
        <section>
          <h2 className="text-2xl font-mono tracking-widest text-muted-foreground mb-8 flex items-center gap-3">
            <Terminal className="w-5 h-5" /> 
            PROFESSIONAL
          </h2>
          
          <div className="space-y-12 border-l border-white/10 pl-6 md:pl-10 ml-2">
            {resumeData.experience.map((exp, i) => (
              <div key={i} className="relative">
                <div className="absolute -left-[29px] md:-left-[45px] top-1.5 w-3 h-3 rounded-full bg-primary ring-4 ring-background" />
                <h3 className="text-xl md:text-2xl font-bold">{exp.title}</h3>
                <p className="text-primary font-mono text-sm tracking-widest mt-1 mb-4">{exp.company}</p>
                <ul className="space-y-3">
                  {exp.points.map((point, j) => (
                    <li key={j} className="text-muted-foreground flex items-start gap-3">
                      <span className="text-primary/50 mt-1.5">▹</span>
                      <span className="leading-relaxed">{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-24">
          <h2 className="text-2xl font-mono tracking-widest text-muted-foreground mb-8 flex items-center gap-3">
            <Database className="w-5 h-5" /> 
            AI TRAINING & PROBLEM DESIGN
          </h2>
          
          <div className="glass-panel p-8 md:p-10">
            <ul className="space-y-4">
              {resumeData.aiTraining.map((item, i) => (
                <li key={i} className="flex items-start gap-4">
                  <div className="mt-1 bg-white/10 p-1.5 rounded-sm">
                    <Code2 className="w-4 h-4 text-primary" />
                  </div>
                  <p className="text-muted-foreground leading-relaxed">{item}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </div>
    </main>
  );
}
