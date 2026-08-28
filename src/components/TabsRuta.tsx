import React from "react";
import { Compass, Sparkles, Zap, Lock } from "lucide-react";
import { RutaType } from "../types";

interface TabsRutaProps {
  rutaActiva: RutaType;
  onChangeRuta: (ruta: RutaType) => void;
}

export default function TabsRuta({ rutaActiva, onChangeRuta }: TabsRutaProps) {
  const rutas = [
    {
      id: "explorador" as RutaType,
      label: "Explorador",
      descripcion: "Explora y analiza la IA en tu mundo cotidiano",
      icono: Compass,
      disponible: true,
      color: "from-violet-500 to-indigo-600",
      bgLight: "bg-violet-50 text-violet-700 border-violet-200",
    },
    {
      id: "creador" as RutaType,
      label: "Creador",
      descripcion: "Diseña, crea y personaliza proyectos con IA",
      icono: Sparkles,
      disponible: true,
      color: "from-teal-500 to-emerald-600",
      bgLight: "bg-teal-50 text-teal-700 border-teal-200",
    },
    {
      id: "innovador" as RutaType,
      label: "Innovador",
      descripcion: "Lidera soluciones e innovación social usando IA",
      icono: Zap,
      disponible: true,
      color: "from-amber-500 to-orange-600",
      bgLight: "bg-amber-50 text-amber-700 border-amber-200",
    },
  ];

  return (
    <div className="w-full" id="selector-rutas">
      {/* Visual Navigation Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {rutas.map((r) => {
          const Icono = r.icono;
          const isActive = r.id === rutaActiva;

          return (
            <button
              key={r.id}
              onClick={() => r.disponible && onChangeRuta(r.id)}
              disabled={!r.disponible}
              id={`tab-ruta-${r.id}`}
              className={`relative text-left p-5 rounded-2xl border transition-all duration-300 focus:outline-hidden ${
                isActive
                  ? "bg-white border-violet-500 shadow-lg ring-2 ring-violet-500/20 translate-y-[-2px]"
                  : r.disponible
                  ? "bg-white border-slate-200 hover:border-violet-300 hover:shadow-md cursor-pointer"
                  : "bg-slate-50/50 border-slate-200/60 cursor-not-allowed opacity-80"
              }`}
            >
              <div className="flex items-start justify-between">
                {/* Path Icon & Header */}
                <div className="flex items-center gap-3">
                  <div
                    className={`p-2.5 rounded-xl ${
                      isActive
                        ? "bg-gradient-to-br from-violet-500 to-indigo-600 text-white shadow-sm"
                        : r.disponible
                        ? "bg-violet-50 text-violet-600"
                        : "bg-slate-200 text-slate-500"
                    }`}
                  >
                    <Icono className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className={`font-semibold text-lg ${isActive ? "text-slate-900 font-bold" : "text-slate-700"}`}>
                      {r.label}
                    </h3>
                    <p className="text-xs text-slate-400 font-mono tracking-wider uppercase mt-0.5">
                      Fase {r.id === "explorador" ? "1" : r.id === "creador" ? "2" : "3"}
                    </p>
                  </div>
                </div>

                {/* Status Badge */}
                {!r.disponible && (
                  <span className="flex items-center gap-1 bg-amber-50 text-amber-700 border border-amber-200/60 px-2 py-0.5 rounded-full text-xs font-medium">
                    <Lock className="w-3 h-3" />
                    <span>Próximamente</span>
                  </span>
                )}
                {isActive && (
                  <span className="bg-emerald-50 text-emerald-700 border border-emerald-200 px-2 py-0.5 rounded-full text-xs font-semibold animate-pulse">
                    Activo
                  </span>
                )}
              </div>

              <p className="mt-3 text-sm text-slate-500 leading-relaxed">
                {r.descripcion}
              </p>

              {/* Decorative Accent bar */}
              {isActive && (
                <div className="absolute bottom-0 left-6 right-6 h-1 bg-gradient-to-r from-violet-500 to-indigo-600 rounded-t-full" />
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}
