import React from "react";
import { 
  MessageSquare, 
  Brain, 
  Music, 
  Briefcase, 
  Users, 
  Clock, 
  Wrench, 
  CheckCircle,
  ArrowRight
} from "lucide-react";
import { Actividad, ProgresoActividad } from "../types";

// @ts-ignore
import promptBattleCover from "../assets/images/prompt_battle_cover_1782825746771.jpg";
// @ts-ignore
import threeAisCover from "../assets/images/three_ais_cover_1782825758708.jpg";
// @ts-ignore
import aiMusicCover from "../assets/images/ai_music_cover_1782825771414.jpg";
// @ts-ignore
import aiPodcastCover from "../assets/images/ai_podcast_cover_1782825797779.jpg";
// @ts-ignore
import algorithmCover from "../assets/images/algorithm_cover_1782825831260.jpg";

// @ts-ignore
import promptBattleMockup from "../assets/images/prompt_battle_mockup_1783029151587.jpg";
// @ts-ignore
import threeAisMockup from "../assets/images/three_ais_mockup_1783029164036.jpg";
// @ts-ignore
import sunoMusicMockup from "../assets/images/suno_music_mockup_1783029173997.jpg";
// @ts-ignore
import notebookPodcastMockup from "../assets/images/notebook_podcast_mockup_1783029183571.jpg";
// @ts-ignore
import algorithmFeedMockup from "../assets/images/algorithm_feed_mockup_1783029193893.jpg";

// @ts-ignore
import tutorialAiMockup from "../assets/images/tutorial_ai_mockup_1783049276420.jpg";
// @ts-ignore
import schoolAiCodeMockup from "../assets/images/school_ai_code_mockup_1783049287627.jpg";
// @ts-ignore
import socialCampaignMockup from "../assets/images/social_campaign_mockup_1783049299030.jpg";
// @ts-ignore
import automationFlowMockup from "../assets/images/automation_flow_mockup_1783049310063.jpg";
// @ts-ignore
import futureLetterMockup from "../assets/images/future_letter_mockup_1783049320629.jpg";

// Real high-fidelity platform screenshots/mockups
// @ts-ignore
import claudeAiUiMockup from "../assets/images/claude_ai_ui_mockup_1783049926574.jpg";
// @ts-ignore
import perplexityUiMockup from "../assets/images/perplexity_ui_mockup_1783049940485.jpg";
// @ts-ignore
import capcutEditorMockup from "../assets/images/capcut_editor_mockup_1783050001636.jpg";
// @ts-ignore
import geminiDocsMockup from "../assets/images/gemini_docs_mockup_1783050014682.jpg";
// @ts-ignore
import makeScenarioMockup from "../assets/images/make_scenario_mockup_1783050027602.jpg";
// @ts-ignore
import notebookLmUiMockup from "../assets/images/notebook_lm_ui_mockup_1783050040131.jpg";
// @ts-ignore
import canvaAiUiMockup from "../assets/images/canva_ai_ui_mockup_1783050052633.jpg";

const activityCovers: Record<string, string> = {
  A1: promptBattleCover,
  A2: promptBattleMockup,
  A3: tutorialAiMockup,
  B1: threeAisCover,
  B2: threeAisMockup,
  B3: schoolAiCodeMockup,
  C1: aiMusicCover,
  C2: sunoMusicMockup,
  C3: socialCampaignMockup,
  D1: aiPodcastCover,
  D2: notebookPodcastMockup,
  D3: automationFlowMockup,
  E1: algorithmCover,
  E2: algorithmFeedMockup,
  E3: futureLetterMockup,
};

interface TarjetaActividadProps {
  key?: string;
  actividad: Actividad;
  progreso: ProgresoActividad | undefined;
  onClick: () => void;
}

export const dimensionMeta = {
  lenguaje: {
    label: "IA y Lenguaje",
    color: "bg-violet-50 text-violet-700 border-violet-200",
    pillColor: "bg-violet-600",
    accentColor: "border-violet-500",
    gradient: "from-violet-500/10 to-indigo-500/5",
    icon: MessageSquare,
  },
  decisiones: {
    label: "IA y Decisiones",
    color: "bg-teal-50 text-teal-700 border-teal-200",
    pillColor: "bg-teal-600",
    accentColor: "border-teal-500",
    gradient: "from-teal-500/10 to-emerald-500/5",
    icon: Brain,
  },
  creacion: {
    label: "IA y Creación",
    color: "bg-rose-50 text-rose-700 border-rose-200",
    pillColor: "bg-rose-600",
    accentColor: "border-rose-500",
    gradient: "from-rose-500/10 to-orange-500/5",
    icon: Music,
  },
  trabajo: {
    label: "IA y Trabajo",
    color: "bg-blue-50 text-blue-700 border-blue-200",
    pillColor: "bg-blue-600",
    accentColor: "border-blue-500",
    gradient: "from-blue-500/10 to-cyan-500/5",
    icon: Briefcase,
  },
  sociedad: {
    label: "IA y Sociedad",
    color: "bg-amber-50 text-amber-800 border-amber-200",
    pillColor: "bg-amber-600",
    accentColor: "border-amber-500",
    gradient: "from-amber-500/10 to-orange-500/5",
    icon: Users,
  },
};

export default function TarjetaActividad({
  actividad,
  progreso,
  onClick,
}: TarjetaActividadProps) {
  const meta = dimensionMeta[actividad.dimension];
  const IconoDimension = meta.icon;

  const totalPasos = actividad.pasos.length;
  const pasosCompletados = progreso
    ? progreso.pasosCompletados.filter(Boolean).length
    : 0;
  const checklistCompletadoCount = progreso
    ? progreso.checklistCompletado.filter(Boolean).length
    : 0;
  const totalChecklist = 4;

  const completada = progreso?.completada || false;

  // Calculate percentage progress of this specific activity
  const progressPercent = totalPasos > 0 
    ? Math.round(((pasosCompletados + (checklistCompletadoCount ? 1 : 0)) / (totalPasos + 1)) * 100)
    : 0;

  return (
    <button
      onClick={onClick}
      id={`actividad-card-${actividad.id}`}
      className={`text-left w-full relative bg-white rounded-2xl border transition-all duration-300 overflow-hidden flex flex-col group cursor-pointer h-full ${
        completada 
          ? "border-emerald-200 bg-emerald-50/5 hover:border-emerald-300 hover:shadow-emerald-100/40 hover:shadow-xl" 
          : actividad.dimension === "lenguaje" ? "border-slate-200/80 hover:border-violet-400 hover:shadow-violet-100/40 hover:shadow-xl"
          : actividad.dimension === "decisiones" ? "border-slate-200/80 hover:border-teal-400 hover:shadow-teal-100/40 hover:shadow-xl"
          : actividad.dimension === "creacion" ? "border-slate-200/80 hover:border-rose-400 hover:shadow-rose-100/40 hover:shadow-xl"
          : actividad.dimension === "trabajo" ? "border-slate-200/80 hover:border-blue-400 hover:shadow-blue-100/40 hover:shadow-xl"
          : "border-slate-200/80 hover:border-amber-400 hover:shadow-amber-100/40 hover:shadow-xl"
      }`}
    >
      {/* Mini Cover Image Header with overlays */}
      <div className="relative w-full h-44 overflow-hidden shrink-0 bg-slate-100">
        <img
          src={activityCovers[actividad.id]}
          alt={actividad.titulo}
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover transform transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-slate-950/15 to-transparent" />
        
        {/* Dimension Pill floating */}
        <span className={`absolute top-3 left-3 text-[10px] font-black px-2.5 py-1 rounded-full border shadow-sm backdrop-blur-xs uppercase tracking-wider ${meta.color}`}>
          {meta.label}
        </span>

        {/* Floating Brand Badges on top right of the card */}
        <div className="absolute top-3 right-3 flex flex-wrap gap-1 justify-end max-w-[150px]">
          {actividad.herramientas.map((h, i) => {
            const low = h.toLowerCase();
            let bg = "bg-slate-900/80 text-white";
            let label = h;
            if (low.includes("chatgpt")) { bg = "bg-emerald-600 border-emerald-500/40 text-emerald-50"; }
            else if (low.includes("gemini")) { bg = "bg-blue-600 border-blue-500/40 text-blue-50"; }
            else if (low.includes("perplexity")) { bg = "bg-teal-700 border-teal-600/40 text-teal-50"; }
            else if (low.includes("suno")) { bg = "bg-amber-600 border-amber-500/40 text-amber-50"; }
            else if (low.includes("canva")) { bg = "bg-purple-600 border-purple-500/40 text-purple-50"; }
            else if (low.includes("notebooklm")) { bg = "bg-emerald-800 border-emerald-700/40 text-emerald-50"; }
            else if (low.includes("instagram") || low.includes("tiktok")) { bg = "bg-rose-600 border-rose-500/40 text-rose-50"; }
            
            return (
              <span key={i} className={`text-[8.5px] font-black px-2 py-0.5 rounded-md border shadow-sm backdrop-blur-xs uppercase tracking-wider ${bg}`}>
                {label}
              </span>
            );
          })}
        </div>
        
        {/* Time Badge floating */}
        <span className="absolute bottom-3 left-3 text-[9px] font-bold px-2 py-0.5 bg-black/60 text-white rounded-md flex items-center gap-1 backdrop-blur-xs">
          <Clock className="w-3 h-3 text-amber-400" />
          {actividad.tiempoEstimado}
        </span>
      </div>

      <div className="p-5 flex-1 flex flex-col justify-between">
        <div>
          {/* Tool Options Badge */}
          <div className="flex items-center justify-between mb-3.5">
            <span className="text-[10px] px-2.5 py-0.5 rounded-full border font-bold flex items-center gap-1.5 bg-violet-50 text-violet-700 border-violet-100/85">
              <Wrench className="w-3 h-3 text-violet-500" />
              <span>{actividad.herramientas.join(" / ")}</span>
            </span>
          </div>

          {/* Title */}
          <h4 className="text-xl font-extrabold text-slate-900 group-hover:text-violet-600 transition-colors duration-200 line-clamp-2 leading-tight">
            {actividad.titulo}
          </h4>

          {/* Detonante short preview */}
          <p className="text-slate-500 text-sm mt-2 line-clamp-2 leading-relaxed">
            {actividad.detonante}
          </p>
        </div>

        <div className="mt-6 pt-4 border-t border-slate-100">
          {/* Bottom Bar: Action / Progress indicator */}
          <div className="flex items-center justify-between">
            {completada ? (
              <div className="flex items-center gap-1.5 text-emerald-600 bg-emerald-50 px-3 py-1 rounded-full text-xs font-bold border border-emerald-100">
                <CheckCircle className="w-4 h-4 text-emerald-500" />
                <span>Completada</span>
              </div>
            ) : progressPercent > 0 ? (
              <div className="w-full mr-4">
                <div className="flex justify-between items-center mb-1">
                  <span className="text-xs text-slate-400 font-medium">Progreso</span>
                  <span className="text-xs font-bold text-violet-600 font-mono">{progressPercent}%</span>
                </div>
                <div className="w-full bg-slate-100 rounded-full h-1.5 overflow-hidden">
                  <div 
                    className="bg-violet-500 h-1.5 rounded-full transition-all duration-300"
                    style={{ width: `${progressPercent}%` }}
                  />
                </div>
              </div>
            ) : (
              <span className="text-xs font-bold text-slate-400 font-mono group-hover:text-violet-500 transition-colors">
                Sin comenzar
              </span>
            )}

            {/* Action button icon */}
            <div className={`p-1.5 rounded-full transition-all duration-300 ${
              completada 
                ? "bg-emerald-50 text-emerald-600 group-hover:bg-emerald-100" 
                : "bg-slate-50 text-slate-400 group-hover:bg-violet-600 group-hover:text-white group-hover:translate-x-1"
            }`}>
              <ArrowRight className="w-4 h-4" />
            </div>
          </div>
        </div>
      </div>
    </button>
  );
}
