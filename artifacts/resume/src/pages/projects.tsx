import { useState } from "react";
import { resumeData, type Project } from "@/lib/data";
import { ArrowUpRight, TrendingUp, Zap, Database, Brain } from "lucide-react";
import {
  Sheet,
  SheetContent,
  SheetTitle,
  SheetDescription,
} from "@/components/ui/sheet";
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend,
  RadarChart, PolarGrid, PolarAngleAxis, Radar,
  ResponsiveContainer,
} from "recharts";

const PROJECT_ICONS = [TrendingUp, Zap, Brain, Database];

const TAG_COLORS: Record<string, string> = {
  "Machine Learning": "bg-blue-500/10 text-blue-400 border-blue-500/20",
  "Risk Modeling": "bg-blue-400/10 text-blue-300 border-blue-400/20",
  "Python": "bg-yellow-500/10 text-yellow-400 border-yellow-500/20",
  "Ensemble Methods": "bg-indigo-500/10 text-indigo-400 border-indigo-500/20",
  "Anomaly Detection": "bg-red-500/10 text-red-400 border-red-500/20",
  "Ensemble Learning": "bg-red-400/10 text-red-300 border-red-400/20",
  "Real-Time": "bg-orange-500/10 text-orange-400 border-orange-500/20",
  "AWS": "bg-orange-400/10 text-orange-300 border-orange-400/20",
  "Deep Learning": "bg-green-500/10 text-green-400 border-green-500/20",
  "LSTM": "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
  "Time-Series": "bg-teal-500/10 text-teal-400 border-teal-500/20",
  "TensorFlow": "bg-green-400/10 text-green-300 border-green-400/20",
  "LLMs": "bg-purple-500/10 text-purple-400 border-purple-500/20",
  "Evaluation": "bg-violet-500/10 text-violet-400 border-violet-500/20",
  "LangChain": "bg-purple-400/10 text-purple-300 border-purple-400/20",
  "Prompt Engineering": "bg-fuchsia-500/10 text-fuchsia-400 border-fuchsia-500/20",
};

function MetricCard({ label, value, sub, color }: { label: string; value: string; sub: string; color: string }) {
  return (
    <div className="glass-panel p-4 flex flex-col gap-1">
      <span className="font-mono text-[9px] text-white/30 uppercase tracking-widest">{label}</span>
      <span className="text-xl md:text-2xl font-black tracking-tighter" style={{ color }}>{value}</span>
      <span className="text-[10px] text-white/40 font-mono">{sub}</span>
    </div>
  );
}

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex items-center gap-3 mb-4">
      <span className="font-mono text-[9px] text-white/25 uppercase tracking-[0.2em]">///</span>
      <span className="font-mono text-[10px] text-white/50 uppercase tracking-widest">{children}</span>
      <div className="flex-1 h-px bg-white/5" />
    </div>
  );
}

const CHART_COLORS = { precision: "#60a5fa", recall: "#34d399", f1: "#a78bfa" };

function PerformanceChart({ data }: { data: Project["performanceChart"] }) {
  return (
    <ResponsiveContainer width="100%" height={200}>
      <BarChart data={data} barCategoryGap="25%">
        <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
        <XAxis dataKey="name" tick={{ fill: "rgba(255,255,255,0.4)", fontSize: 9, fontFamily: "monospace" }} axisLine={false} tickLine={false} />
        <YAxis domain={[0, 100]} tick={{ fill: "rgba(255,255,255,0.3)", fontSize: 9, fontFamily: "monospace" }} axisLine={false} tickLine={false} tickFormatter={(v) => `${v}%`} />
        <Tooltip
          contentStyle={{ background: "#0d0d0d", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 8, fontFamily: "monospace", fontSize: 11 }}
          labelStyle={{ color: "white" }}
          formatter={(value: number) => [`${value}%`]}
        />
        <Legend wrapperStyle={{ fontSize: 10, fontFamily: "monospace", color: "rgba(255,255,255,0.4)" }} />
        <Bar dataKey="precision" name="Precision" fill={CHART_COLORS.precision} radius={[3, 3, 0, 0]} />
        <Bar dataKey="recall" name="Recall" fill={CHART_COLORS.recall} radius={[3, 3, 0, 0]} />
        <Bar dataKey="f1" name="F1 Score" fill={CHART_COLORS.f1} radius={[3, 3, 0, 0]} />
      </BarChart>
    </ResponsiveContainer>
  );
}

function FeatureRadar({ data, color }: { data: Project["featureImportance"]; color: string }) {
  const radarData = data.map((d) => ({
    feature: d.feature.length > 16 ? d.feature.slice(0, 15) + "…" : d.feature,
    importance: d.importance,
  }));
  return (
    <ResponsiveContainer width="100%" height={200}>
      <RadarChart data={radarData}>
        <PolarGrid stroke="rgba(255,255,255,0.08)" />
        <PolarAngleAxis dataKey="feature" tick={{ fill: "rgba(255,255,255,0.35)", fontSize: 9, fontFamily: "monospace" }} />
        <Radar name="Importance" dataKey="importance" stroke={color} fill={color} fillOpacity={0.15} strokeWidth={2} />
        <Tooltip
          contentStyle={{ background: "#0d0d0d", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 8, fontFamily: "monospace", fontSize: 11 }}
          formatter={(value: number) => [`${value}%`, "Weight"]}
        />
      </RadarChart>
    </ResponsiveContainer>
  );
}

function FeatureBar({ data, color }: { data: Project["featureImportance"]; color: string }) {
  return (
    <div className="space-y-3">
      {data.map((item) => (
        <div key={item.feature}>
          <div className="flex justify-between text-[10px] font-mono mb-1">
            <span className="text-white/55">{item.feature}</span>
            <span style={{ color }}>{item.importance}%</span>
          </div>
          <div className="h-[3px] w-full bg-white/5 rounded-full overflow-hidden">
            <div className="h-full rounded-full" style={{ width: `${item.importance}%`, background: color }} />
          </div>
        </div>
      ))}
    </div>
  );
}

function ModelTable({ data, color }: { data: Project["modelComparison"]; color: string }) {
  const isFinal = (model: string) =>
    ["ensemble", "final", "full", "optimized", "bi-lstm", "after"].some((k) =>
      model.toLowerCase().includes(k)
    );
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-[11px] font-mono">
        <thead>
          <tr className="border-b border-white/5">
            {["Model", "AUC-ROC", "Precision", "Recall", "F1"].map((h, i) => (
              <th key={h} className={`py-2 text-white/25 font-normal tracking-widest uppercase text-[9px] ${i === 0 ? "text-left pr-4" : "text-right px-3"}`}>{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {data.map((row) => {
            const best = isFinal(row.model);
            return (
              <tr key={row.model} className={`border-b border-white/[0.03] ${best ? "bg-white/[0.03]" : ""}`}>
                <td className="py-2.5 pr-4">
                  <span style={best ? { color } : { color: "rgba(255,255,255,0.45)" }}>{row.model}</span>
                  {best && <span className="ml-2 text-[8px] px-1.5 py-0.5 rounded" style={{ background: `${color}22`, color }}>BEST</span>}
                </td>
                {[row.auc.toFixed(2), `${(row.precision * 100).toFixed(0)}%`, `${(row.recall * 100).toFixed(0)}%`, `${(row.f1 * 100).toFixed(0)}%`].map((val, i) => (
                  <td key={i} className="text-right py-2.5 px-3" style={best ? { color } : { color: "rgba(255,255,255,0.35)" }}>{val}</td>
                ))}
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

function TechStackTable({ data }: { data: Project["techStack"] }) {
  return (
    <div>
      {data.map((row, i) => (
        <div key={i} className="flex gap-4 py-2.5 border-b border-white/[0.04] last:border-0">
          <span className="font-mono text-[9px] text-white/25 uppercase tracking-widest w-32 flex-shrink-0 pt-0.5">{row.layer}</span>
          <span className="text-[11px] text-white/55 leading-relaxed">{row.tools}</span>
        </div>
      ))}
    </div>
  );
}

function PipelineSteps({ data, color }: { data: Project["pipeline"]; color: string }) {
  return (
    <div>
      {data.map((step, i) => (
        <div key={i} className="flex gap-3 relative">
          <div className="flex flex-col items-center">
            <div className="w-6 h-6 rounded-full border flex items-center justify-center text-[8px] font-mono font-bold flex-shrink-0 z-10 bg-[#0d0d0d]" style={{ borderColor: color, color }}>
              {i + 1}
            </div>
            {i < data.length - 1 && <div className="w-px flex-1 my-1" style={{ background: `${color}25` }} />}
          </div>
          <div className="pb-4 pt-0.5 min-h-[2.5rem]">
            <div className="text-[11px] font-semibold text-white/75 mb-0.5">{step.name}</div>
            <div className="text-[10px] text-white/35 font-mono leading-relaxed">{step.desc}</div>
          </div>
        </div>
      ))}
    </div>
  );
}

function ProjectDetail({ project }: { project: Project }) {
  return (
    <div className="flex flex-col h-full bg-[#080808]">
      <div className="relative h-44 flex-shrink-0 overflow-hidden">
        <img
          src={project.image}
          alt={project.title}
          className="w-full h-full object-cover"
          style={{ filter: "brightness(0.3) saturate(0.6)" }}
        />
        <div className="absolute inset-0" style={{ background: `linear-gradient(to bottom, ${project.color}15 0%, #080808 100%)` }} />
        <div className="absolute inset-0 p-5 flex flex-col justify-end">
          <div className="flex flex-wrap gap-1.5 mb-2">
            {project.tags.map((tag) => (
              <span key={tag} className={`text-[8px] font-mono px-2 py-0.5 rounded border uppercase tracking-widest ${TAG_COLORS[tag] ?? "bg-white/5 text-white/40 border-white/10"}`}>
                {tag}
              </span>
            ))}
          </div>
          <h2 className="text-xl font-black tracking-tighter text-white leading-tight">{project.title}</h2>
          <p className="text-[11px] text-white/40 font-mono mt-0.5">{project.tagline}</p>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-5 space-y-8">
        <div>
          <SectionLabel>Overview</SectionLabel>
          <p className="text-[12px] text-white/55 leading-relaxed">{project.overview}</p>
        </div>

        <div>
          <SectionLabel>Key Metrics</SectionLabel>
          <div className="grid grid-cols-2 gap-2.5">
            {project.keyMetrics.map((m) => (
              <MetricCard key={m.label} label={m.label} value={m.value} sub={m.sub} color={project.color} />
            ))}
          </div>
        </div>

        <div>
          <SectionLabel>Model Performance</SectionLabel>
          <div className="glass-panel p-3 mb-4">
            <PerformanceChart data={project.performanceChart} />
          </div>
          <ModelTable data={project.modelComparison} color={project.color} />
        </div>

        <div className="grid grid-cols-1 gap-8">
          <div>
            <SectionLabel>Feature Importance</SectionLabel>
            <div className="glass-panel p-3 mb-4">
              <FeatureRadar data={project.featureImportance} color={project.color} />
            </div>
            <FeatureBar data={project.featureImportance} color={project.color} />
          </div>

          <div>
            <SectionLabel>Pipeline Architecture</SectionLabel>
            <PipelineSteps data={project.pipeline} color={project.color} />
          </div>
        </div>

        <div>
          <SectionLabel>Tech Stack</SectionLabel>
          <div className="glass-panel p-4">
            <TechStackTable data={project.techStack} />
          </div>
        </div>

        <p className="text-[9px] font-mono text-white/15 uppercase tracking-widest pb-2">
          All metrics derived from internal evaluation benchmarks.
        </p>
      </div>
    </div>
  );
}

export default function Projects() {
  const [selected, setSelected] = useState<Project | null>(null);

  return (
    <>
      <main className="min-h-screen pt-28 pb-24 px-6 md:px-16 lg:px-24 max-w-7xl mx-auto" data-testid="page-projects">
        <div className="mb-14">
          <div className="flex items-center gap-3 mb-4">
            <span className="font-mono text-[9px] text-white/25 uppercase tracking-[0.2em]">04</span>
            <div className="h-px w-8 bg-white/10" />
          </div>
          <h1 className="text-5xl md:text-7xl font-black tracking-tighter mb-4 uppercase">Selected Projects</h1>
          <div className="h-[2px] w-16 bg-primary mb-4" />
          <p className="text-sm text-white/40 font-mono max-w-xl leading-relaxed">
            Production-grade ML systems and AI infrastructure built for measurable business impact. Click any project to explore the architecture, metrics, and technical details.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {resumeData.projects.map((project, i) => {
            const Icon = PROJECT_ICONS[i % PROJECT_ICONS.length];
            return (
              <button
                key={project.id}
                onClick={() => setSelected(project)}
                data-testid={`card-project-${project.id}`}
                className="group text-left glass-panel overflow-hidden relative transition-all duration-500 hover:border-white/15 hover:bg-white/[0.03] focus:outline-none focus-visible:ring-1 focus-visible:ring-white/20"
              >
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    style={{ filter: "brightness(0.35) saturate(0.6)" }}
                  />
                  <div className="absolute inset-0" style={{ background: `linear-gradient(135deg, ${project.color}20 0%, transparent 60%), linear-gradient(to bottom, transparent 40%, #080808 100%)` }} />
                  <div className="absolute top-4 left-4 flex flex-wrap gap-1.5">
                    {project.tags.slice(0, 2).map((tag) => (
                      <span key={tag} className={`text-[8px] font-mono px-2 py-0.5 rounded border uppercase tracking-widest ${TAG_COLORS[tag] ?? "bg-white/5 text-white/40 border-white/10"}`}>
                        {tag}
                      </span>
                    ))}
                  </div>
                  <div className="absolute top-4 right-4 opacity-25 text-5xl font-black font-mono tracking-tighter text-white leading-none">
                    0{i + 1}
                  </div>
                </div>

                <div className="p-6">
                  <div className="flex items-start justify-between gap-4 mb-3">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0" style={{ background: `${project.color}18`, border: `1px solid ${project.color}30` }}>
                        <Icon className="w-4 h-4" style={{ color: project.color }} />
                      </div>
                      <h3 className="text-base md:text-lg font-bold tracking-tight leading-tight">{project.title}</h3>
                    </div>
                    <ArrowUpRight className="w-4 h-4 flex-shrink-0 text-white/20 group-hover:text-white/60 transition-colors mt-0.5" />
                  </div>

                  <p className="text-[12px] text-white/45 leading-relaxed mb-5">{project.description}</p>

                  <div className="grid grid-cols-2 gap-2.5">
                    {project.keyMetrics.slice(0, 2).map((m) => (
                      <div key={m.label} className="bg-white/[0.03] rounded-lg p-3 border border-white/[0.06]">
                        <div className="font-mono text-[8px] text-white/25 uppercase tracking-widest mb-1">{m.label}</div>
                        <div className="text-lg font-black tracking-tighter" style={{ color: project.color }}>{m.value}</div>
                      </div>
                    ))}
                  </div>

                  <div className="mt-4 flex items-center gap-2 text-[9px] font-mono tracking-[0.2em] opacity-0 group-hover:opacity-100 transition-opacity duration-300" style={{ color: project.color }}>
                    VIEW FULL DETAILS <ArrowUpRight className="w-3 h-3" />
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </main>

      <Sheet open={!!selected} onOpenChange={(open) => { if (!open) setSelected(null); }}>
        <SheetContent
          side="right"
          className="w-full sm:max-w-2xl p-0 border-white/[0.07] bg-[#080808] overflow-hidden"
          data-testid="sheet-project-detail"
        >
          <SheetTitle className="sr-only">
            {selected?.title ?? "Project Details"}
          </SheetTitle>
          <SheetDescription className="sr-only">
            {selected?.tagline ?? "Detailed project information"}
          </SheetDescription>
          {selected && <ProjectDetail project={selected} />}
        </SheetContent>
      </Sheet>
    </>
  );
}
