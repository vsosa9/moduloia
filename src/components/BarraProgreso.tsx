import React from "react";
import { Award, Trophy, Compass, Sparkles } from "lucide-react";
// @ts-ignore
import heroBanner from "../assets/images/teen_ai_hero_banner_1782792251844.jpg";

interface BarraProgresoProps {
  completadasCount: number;
  totalCount: number;
  nombreEstudiante: string;
}

export default function BarraProgreso({
  completadasCount,
  totalCount,
  nombreEstudiante,
}: BarraProgresoProps) {
  const porcentaje = totalCount > 0 ? Math.round((completadasCount / totalCount) * 100) : 0;

  // Custom messages based on progress
  let mensaje = "¡Hola! Comienza con tu primera actividad hoy. 🚀";
  if (porcentaje > 0 && porcentaje < 40) {
    mensaje = "¡Excelente comienzo! Sigue explorando y experimentando con la IA. 🌟";
  } else if (porcentaje >= 40 && porcentaje < 80) {
    mensaje = "¡Vas por muy buen camino! Estás ganando superpoderes prácticos e increíbles. 🔥";
  } else if (porcentaje >= 80 && porcentaje < 100) {
    mensaje = "¡Casi listo! Completa tu última práctica libre para graduar tu perfil tecnológico. ⚡";
  } else if (porcentaje === 100) {
    mensaje = "¡FELICITACIONES! Has completado exitosamente todas tus prácticas libres de IA. 🏆";
  }

  return (
    <div className="w-full bg-white rounded-3xl border border-slate-150 p-6 md:p-8 shadow-sm relative overflow-hidden" id="dashboard-progress-panel">
      {/* Visual background decoration */}
      <div className="absolute right-0 top-0 w-48 h-48 bg-gradient-to-br from-violet-500/10 to-indigo-500/10 rounded-full blur-3xl -z-10 animate-pulse" />
      <div className="absolute left-1/3 bottom-0 w-32 h-32 bg-gradient-to-tr from-teal-500/5 to-emerald-500/5 rounded-full blur-2xl -z-10" />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        {/* Left column: Student welcome info and stats */}
        <div className="lg:col-span-7 space-y-6">
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <span className="bg-violet-100 text-violet-700 text-[10px] font-extrabold px-2 py-1 rounded-lg font-mono tracking-wider uppercase flex items-center gap-1">
                <Compass className="w-3 h-3" />
                Reto Exploración Digital
              </span>
              <span className="bg-amber-100 text-amber-800 text-[10px] font-extrabold px-2 py-1 rounded-lg uppercase tracking-wider flex items-center gap-1">
                <Sparkles className="w-3 h-3" />
                Divertidamente Práctico
              </span>
            </div>

            <h2 className="text-2xl md:text-3.5xl font-black text-slate-900 tracking-tight leading-none font-display">
              {nombreEstudiante ? `¡Hola de nuevo, ${nombreEstudiante}! 👋` : "¡Bienvenido a tu Espacio de IA! 🤖"}
            </h2>
            <p className="text-sm md:text-base text-slate-500 leading-relaxed font-semibold">
              {mensaje}
            </p>
          </div>

          {/* Progress Indicators bar */}
          <div className="flex flex-col sm:flex-row sm:items-center gap-5 bg-slate-50 border border-slate-100/80 p-4.5 rounded-2xl justify-between">
            <div className="flex items-center gap-4">
              <div className="relative w-16 h-16 flex items-center justify-center bg-white rounded-full border border-slate-200/80 shadow-xs shrink-0">
                {/* SVG circle track */}
                <svg className="w-14 h-14 transform -rotate-90">
                  <circle
                    cx="28"
                    cy="28"
                    r="24"
                    className="stroke-slate-100"
                    strokeWidth="4"
                    fill="transparent"
                  />
                  <circle
                    cx="28"
                    cy="28"
                    r="24"
                    className="stroke-violet-600 transition-all duration-500 animate-pulse"
                    strokeWidth="4"
                    fill="transparent"
                    strokeDasharray={2 * Math.PI * 24}
                    strokeDashoffset={2 * Math.PI * 24 * (1 - porcentaje / 100)}
                    strokeLinecap="round"
                  />
                </svg>
                <span className="absolute text-xs font-black text-slate-900 font-mono">
                  {porcentaje}%
                </span>
              </div>

              <div>
                <div className="flex items-baseline gap-1">
                  <span className="text-2.5xl font-black text-slate-900 font-mono">{completadasCount}</span>
                  <span className="text-xs text-slate-400 font-semibold">de</span>
                  <span className="text-lg font-bold text-slate-500 font-mono">{totalCount}</span>
                </div>
                <p className="text-[10px] text-slate-500 font-bold uppercase tracking-wider mt-0.5">
                  Prácticas Completadas ✅
                </p>
                <div className="flex gap-1 mt-1.5">
                  {Array(totalCount)
                    .fill(0)
                    .map((_, i) => (
                      <div
                        key={i}
                        className={`w-3.5 h-1.5 rounded-full transition-all duration-300 ${
                          i < completadasCount ? "bg-emerald-500 scale-105" : "bg-slate-200"
                        }`}
                      />
                    ))}
                </div>
              </div>
            </div>

            <div className="border-t sm:border-t-0 sm:border-l border-slate-200/80 pt-3 sm:pt-0 sm:pl-5 flex flex-col justify-center">
              <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest block">Rango Actual:</span>
              <span className="text-xs font-extrabold text-violet-700 mt-1 bg-violet-50 border border-violet-100 px-2.5 py-1 rounded-lg flex items-center gap-1.5 self-start">
                ⚡ {porcentaje === 100 ? "Maestro de la IA" : porcentaje >= 40 ? "Tecnólogo Creativo" : "Explorador Novato"}
              </span>
            </div>
          </div>
        </div>

        {/* Right column: Beautiful Teen-AI Vector Illustration with overlays */}
        <div className="lg:col-span-5 relative group overflow-hidden rounded-2xl border border-slate-150/80 shadow-xs">
          <img
            src={heroBanner}
            alt="Exploración de Inteligencia Artificial"
            referrerPolicy="no-referrer"
            className="w-full h-48 md:h-56 object-cover transform transition-transform duration-700 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/10 to-transparent" />
          <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between">
            <span className="bg-black/40 backdrop-blur-md text-white text-[10px] font-bold px-2.5 py-1 rounded-full border border-white/10 flex items-center gap-1.5">
              🎮 Modo Práctica Libre Activo
            </span>
            <span className="text-[10px] text-white/90 font-black tracking-wide font-mono drop-shadow-sm">
              💡 Crack The Code
            </span>
          </div>
        </div>
      </div>

      {/* Mini summary indicators - Cleaned and streamlined for Teenagers */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-6 pt-6 border-t border-slate-150">
        <div className="flex items-center gap-3 bg-slate-50/50 p-3 rounded-xl border border-slate-100">
          <div className="p-2 rounded-lg bg-indigo-50 text-indigo-600">
            <Trophy className="w-4.5 h-4.5 animate-bounce" style={{ animationDuration: '3s' }} />
          </div>
          <div>
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider leading-none">Mi Perfil</p>
            <p className="text-xs font-bold text-slate-700 mt-1">Explorador de IA Inteligente 🚀</p>
          </div>
        </div>

        <div className="flex items-center gap-3 bg-slate-50/50 p-3 rounded-xl border border-slate-100">
          <div className="p-2 rounded-lg bg-emerald-50 text-emerald-600">
            <Award className="w-4.5 h-4.5 animate-pulse" />
          </div>
          <div>
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider leading-none">Tipo de Práctica</p>
            <p className="text-xs font-bold text-slate-700 mt-1">¡Cero Exámenes, Pura Experimentación! 🎉</p>
          </div>
        </div>
      </div>
    </div>
  );
}
