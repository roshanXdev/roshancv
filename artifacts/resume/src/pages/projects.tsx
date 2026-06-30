import { useState } from "react";
import { resumeData, type Project } from "@/lib/data";
import { X, ArrowUpRight, TrendingUp, Zap, Database, Brain } from "lucide-react";
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend,
  RadarChart, PolarGrid, PolarAngleAxis, Radar,
  ResponsiveContainer, Cell
} from "recharts";

const PROJECT_ICONS = [TrendingUp, Zap, Brain, Database];

const TAG_COLORS: Record<string, string> = {
  "Machine Learning": "bg-blue-500/10 text-blue-400 border-blue-500/20",
  "Risk Modeling": "bg-blue-400/10 text-blue-300 border-blue-400/20",
  "Python": "bg-yellow-500/10 text-yellow-400 border-yellow-500/20",
  "Ensemble Methods": "bg-indigo-500/10 text-indigo-400 border-indigo-500/20",
  "Anomaly Detection": "bg-red-500/10 text-red-400 border-red-500/20",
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
    <div className="glass-panel p-5 flex flex-col gap-1">
      <span className="font-mono text-[9px] text-white/30 uppercase tracking-widest">{label}</span>
      <span className="text-2xl md:text-3xl font-black tracking-tighter" style={{ color }}>{value}</span>
      <span className="text-[11px] text-white/40 font-mono">{sub}</span>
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

function PerformanceChart({ data, color }: { data: Project["performanceChart"]; color: string }) {
  return (
    <ResponsiveContainer width="100%" height={220}>
      <BarChart data={data} barCategoryGap="25%">
        <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
        <XAxis dataKey="name" tick={{ fill: "rgba(255,255,255,0.4)", fontSize: 10, fontFamily: "monospace" }} axisLine={false} tickLine={false} />
        <YAxis domain={[0, 100]} tick={{ fill: "rgba(255,255,255,0.3)", fontSize: 9, fontFamily: "monospace" }} axisLine={false} tickLine={false} tickFormatter={(v) => `${v}%`} />
        <Tooltip
          contentStyle={{ background: "#0a0a0a", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 8, fontFamily: "monospace", fontSize: 11 }}
          labelStyle={{ color: "white" }}
          formatter={(value: number) => [`${value}%`]}
        />
        <Legend wrapperStyle={{ fontSize: 10, fontFamily: "monospace", color: "rgba(255,255,255,0.5)" }} />
        <Bar dataKey="precision" name="Precision" fill={CHART_COLORS.precision} radius={[3, 3, 0, 0]} />
        <Bar dataKey="recall" name="Recall" fill={CHART_COLORS.recall} radius={[3, 3, 0, 0]} />
        <Bar dataKey="f1" name="F1 Score" fill={CHART_COLORS.f1} radius={[3, 3, 0, 0]} />
      </BarChart>
    </ResponsiveContainer>
  );
}

function FeatureRadar({ data, color }: { data: Project["featureImportance"]; color: string }) {
  const radarData = data.map((d) => ({ feature: d.feature.length > 16 ? d.feature.slice(0, 15) + "…" : d.feature, importance: d.importance }));
  return (
    <ResponsiveContainer width="100%" height={220}>
      <RadarChart data={radarData}>
        <PolarGrid stroke="rgba(255,255,255,0.08)" />
        <PolarAngleAxis dataKey="feature" tick={{ fill: "rgba(255,255,255,0.4)", fontSize: 9, fontFamily: "monospace" }} />
        <Radar name="Importance" dataKey="importance" stroke={color} fill={color} fillOpacity={0.15} strokeWidth={2} />
        <Tooltip
          contentStyle={{ background: "#0a0a0a", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 8, fontFamily: "monospace", fontSize: 11 }}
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
            <span className="text-white/60">{item.feature}</span>
            <span style={{ color }}>{item.importance}%</span>
          </div>
          <div className="h-[3px] w-full bg-white/5 rounded-full overflow-hidden">
            <div
              className="h-full rounded-full transition-all duration-700"
              style={{ width: `${item.importance}%`, background: color }}
            />
          </div>
        </div>
      ))}
    </div>
  );
}

function ModelTable({ data, color }: { data: Project["modelComparison"]; color: string }) {
  const isFinal = (model: string) => model.toLowerCase().includes("ensemble") || model.toLowerCase().includes("final") || model.toLowerCase().includes("full") || model.toLowerCase().includes("optimized") || model.toLowerCase().includes("bi-lstm") || model.toLowerCase().includes("after");
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-[11px] font-mono">
        <thead>
          <tr className="border-b border-white/5">
            <th className="text-left py-2 pr-4 text-white/30 font-normal tracking-widest uppercase text-[9px]">Model</th>
            <th className="text-right py-2 px-3 text-white/30 font-normal tracking-widest uppercase text-[9px]">AUC-ROC</th>
            <th className="text-right py-2 px-3 text-white/30 font-normal tracking-widest uppercase text-[9px]">Precision</th>
            <th className="text-right py-2 px-3 text-white/30 font-normal tracking-widest uppercase text-[9px]">Recall</th>
            <th className="text-right py-2 pl-3 text-white/30 font-normal tracking-widest uppercase text-[9px]">F1</th>
          </tr>
        </thead>
        <tbody>
          {data.map((row) => {
            const highlight = isFinal(row.model);
            return (
              <tr key={row.model} className={`border-b border-white/[0.03] ${highlight ? "bg-white/[0.03]" : ""}`}>
                <td className="py-3 pr-4">
                  <span style={highlight ? { color } : { color: "rgba(255,255,255,0.5)" }}>{row.model}</span>
                  {highlight && <span className="ml-2 text-[8px] px-1.5 py-0.5 rounded" style={{ background: `${color}22`, color }}>BEST</span>}
                </td>
                <td className="text-right py-3 px-3" style={highlight ? { color } : { color: "rgba(255,255,255,0.45)" }}>{row.auc.toFixed(2)}</td>
                <td className="text-right py-3 px-3" style={highlight ? { color } : { color: "rgba(255,255,255,0.45)" }}>{(row.precision * 100).toFixed(0)}%</td>
                <td className="text-right py-3 px-3" style={highlight ? { color } : { color: "rgba(255,255,255,0.45)" }}>{(row.recall * 100).toFixed(0)}%</td>
                <td className="text-right py-3 pl-3" style={highlight ? { color } : { color: "rgba(255,255,255,0.45)" }}>{(row.f1 * 100).toFixed(0)}%</td>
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
    <div className="space-y-0">
      {data.map((row, i) => (
        <div key={i} className="flex gap-4 py-2.5 border-b border-white/[0.04] last:border-0">
          <span className="font-mono text-[9px] text-white/25 uppercase tracking-widest w-36 flex-shrink-0 pt-0.5">{row.layer}</span>
          <span className="text-[11px] text-white/60 leading-relaxed">{row.tools}</span>
        </div>
      ))}
    </div>
  );
}

function PipelineSteps({ data, color }: { data: Project["pipeline"]; color: string }) {
  return (
    <div className="space-y-0">
      {data.map((step, i) => (
        <div key={i} className="flex gap-4 relative">
          <div className="flex flex-col items-center">
            <div className="w-7 h-7 rounded-full border flex items-center justify-center text-[9px] font-mono font-bold flex-shrink-0 z-10 bg-[#0a0a0a]" style={{ borderColor: color, color }}>
              {step.step}
            </div>
            {i < data.length - 1 && <div className="w-px flex-1 my-1" style={{ background: `${color}30` }} />}
          </div>
          <div className="pb-5 pt-0.5 min-h-[3rem]">
            <div className="text-[11px] font-semibold text-white/80 mb-0.5">{step.name}</div>
            <div className="text-[10px] text-white/40 font-mono leading-relaxed">{step.desc}</div>
          </div>
        </div>
      ))}
    </div>
  );
}

function ProjectDetailSheet({ project, onClose }: { project: Project; onClose: () => void }) {
  return (
    <div className="fixed inset-0 z-50 flex">
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose} />
      <div className="relative ml-auto w-full max-w-4xl bg-[#080808] border-l border-white/[0.07] overflow-y-auto h-full flex flex-col">
        <div
          className="relative h-48 md:h-64 flex-shrink-0 overflow-hidden"
          style={{ borderBottom: `1px solid ${project.color}22` }}
        >
          <img
            src={project.image}
            alt={project.title}
            className="w-full h-full object-cover"
            style={{ filter: "brightness(0.35) saturate(0.7)" }}
          />
          <div className="absolute inset-0" style={{ background: `linear-gradient(to bottom, transparent 30%, #080808 100%)` }} />
          <div className="absolute inset-0 p-6 md:p-8 flex flex-col justify-between">
            <button
              onClick={onClose}
              className="self-end w-9 h-9 rounded-full border border-white/10 flex items-center justify-center hover:bg-white/10 transition-colors"
              data-testid="button-close-detail"
            >
              <X className="w-4 h-4 text-white/70" />
            </button>
            <div>
              <div className="flex flex-wrap gap-2 mb-3">
                {project.tags.map((tag) => (
                  <span key={tag} className={`text-[9px] font-mono px-2 py-0.5 rounded border uppercase tracking-widest ${TAG_COLORS[tag] ?? "bg-white/5 text-white/40 border-white/10"}`}>
                    {tag}
                  </span>
                ))}
              </div>
              <h2 className="text-2xl md:text-3xl font-black tracking-tighter text-white">{project.title}</h2>
              <p className="text-sm text-white/50 font-mono mt-1">{project.tagline}</p>
            </div>
          </div>
        </div>

        <div className="flex-1 p-6 md:p-8 space-y-10">
          <div>
            <SectionLabel>Overview</SectionLabel>
            <p className="text-[13px] text-white/60 leading-relaxed">{project.overview}</p>
          </div>

          <div>
            <SectionLabel>Key Metrics</SectionLabel>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {project.keyMetrics.map((m) => (
                <MetricCard key={m.label} label={m.label} value={m.value} sub={m.sub} color={project.color} />
              ))}
            </div>
          </div>

          <div>
            <SectionLabel>Model Performance Comparison</SectionLabel>
            <div className="glass-panel p-4 mb-4">
              <PerformanceChart data={project.performanceChart} color={project.color} />
            </div>
            <ModelTable data={project.modelComparison} color={project.color} />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <SectionLabel>Feature Importance</SectionLabel>
              <div className="glass-panel p-4 mb-4">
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
            <div className="glass-panel p-5">
              <TechStackTable data={project.techStack} />
            </div>
          </div>

          <div className="pt-4 border-t border-white/5">
            <p className="text-[10px] font-mono text-white/20 uppercase tracking-widest">
              All metrics derived from internal evaluation benchmarks. Model performance varies by dataset and configuration.
            </p>
          </div>
        </div>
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
                className="group text-left glass-panel overflow-hidden relative transition-all duration-500 hover:border-white/15 hover:bg-white/[0.03] focus:outline-none"
              >
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    style={{ filter: "brightness(0.4) saturate(0.6)" }}
                  />
                  <div
                    className="absolute inset-0"
                    style={{ background: `linear-gradient(135deg, ${project.color}22 0%, transparent 60%), linear-gradient(to bottom, transparent 40%, #080808 100%)` }}
                  />
                  <div className="absolute top-4 left-4 flex flex-wrap gap-1.5">
                    {project.tags.slice(0, 2).map((tag) => (
                      <span key={tag} className={`text-[8px] font-mono px-2 py-0.5 rounded border uppercase tracking-widest ${TAG_COLORS[tag] ?? "bg-white/5 text-white/40 border-white/10"}`}>
                        {tag}
                      </span>
                    ))}
                  </div>
                  <div className="absolute top-4 right-4 opacity-30 text-5xl font-black font-mono tracking-tighter text-white leading-none">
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
                    <ArrowUpRight
                      className="w-4 h-4 flex-shrink-0 text-white/20 group-hover:text-white/60 transition-colors mt-0.5"
                    />
                  </div>

                  <p className="text-[12px] text-white/50 leading-relaxed mb-5">{project.description}</p>

                  <div className="grid grid-cols-2 gap-3">
                    {project.keyMetrics.slice(0, 2).map((m) => (
                      <div key={m.label} className="bg-white/[0.03] rounded-lg p-3 border border-white/[0.06]">
                        <div className="font-mono text-[8px] text-white/25 uppercase tracking-widest mb-1">{m.label}</div>
                        <div className="text-lg font-black tracking-tighter" style={{ color: project.color }}>{m.value}</div>
                      </div>
                    ))}
                  </div>

                  <div className="mt-5 flex items-center gap-2 text-[9px] font-mono tracking-[0.2em] transition-all duration-300 group-hover:opacity-100 opacity-40" style={{ color: project.color }}>
                    VIEW FULL DETAILS
                    <ArrowUpRight className="w-3 h-3" />
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </main>

      {selected && (
        <ProjectDetailSheet
          project={selected}
          onClose={() => setSelected(null)}
        />
      )}
    </>
  );
}
