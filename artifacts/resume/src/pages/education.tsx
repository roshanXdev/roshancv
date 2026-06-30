import { resumeData } from "@/lib/data";
import { GraduationCap, Cpu } from "lucide-react";

export default function Education() {
  return (
    <main className="min-h-screen pt-32 pb-24 px-6 md:px-24 max-w-6xl mx-auto" data-testid="page-education">
      <div className="mb-16">
        <h1 className="text-4xl md:text-6xl font-bold tracking-tighter mb-4">EDUCATION</h1>
        <div className="h-1 w-20 bg-primary"></div>
      </div>

      <div className="space-y-20">
        <section>
          <h2 className="text-2xl font-mono tracking-widest text-muted-foreground mb-8 flex items-center gap-3">
            <Cpu className="w-5 h-5" /> 
            CORE EXPERTISE
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {resumeData.coreExpertise.map((skill, i) => (
              <div key={i} className="glass-panel p-6">
                <h3 className="text-sm font-mono tracking-widest text-primary mb-3">{skill.category.toUpperCase()}</h3>
                <p className="text-foreground leading-relaxed">{skill.skills}</p>
              </div>
            ))}
          </div>
        </section>

        <section>
          <h2 className="text-2xl font-mono tracking-widest text-muted-foreground mb-8 flex items-center gap-3">
            <GraduationCap className="w-5 h-5" /> 
            ACADEMIC BACKGROUND
          </h2>
          
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-white/10 font-mono text-xs tracking-widest text-muted-foreground">
                  <th className="py-4 pr-4">QUALIFICATION</th>
                  <th className="py-4 px-4">INSTITUTION</th>
                  <th className="py-4 px-4">SCORE</th>
                  <th className="py-4 pl-4 text-right">YEAR</th>
                </tr>
              </thead>
              <tbody>
                {resumeData.education.map((edu, i) => (
                  <tr key={i} className="border-b border-white/5 hover:bg-white/[0.02] transition-colors">
                    <td className="py-5 pr-4 font-medium">{edu.qualification}</td>
                    <td className="py-5 px-4 text-muted-foreground">{edu.institution}</td>
                    <td className="py-5 px-4 font-mono text-primary">{edu.score}</td>
                    <td className="py-5 pl-4 text-right text-muted-foreground font-mono">{edu.year}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </main>
  );
}
