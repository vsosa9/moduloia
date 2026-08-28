import React, { useState, useEffect } from "react";
import { Compass, Sparkles, Zap, GraduationCap, Github, Laptop, RefreshCw } from "lucide-react";
import { actividades } from "./data/actividades";
import { Actividad, ProgresoUsuario, RutaType, ProgresoActividad } from "./types";
import TabsRuta from "./components/TabsRuta";
import TarjetaActividad from "./components/TarjetaActividad";
import VistaActividad from "./components/VistaActividad";
import BarraProgreso from "./components/BarraProgreso";
import InstruccionesMetodologicas from "./components/InstruccionesMetodologicas";

const LOCAL_STORAGE_KEY = "ctc_modulo_ia_progreso";

export default function App() {
  const [rutaSeleccionada, setRutaSeleccionada] = useState<RutaType>("explorador");
  const [actividadSeleccionada, setActividadSeleccionada] = useState<Actividad | null>(null);
  
  // Load initial progress from LocalStorage or initialize empty
  const [progreso, setProgreso] = useState<ProgresoUsuario>(() => {
    const saved = localStorage.getItem(LOCAL_STORAGE_KEY);
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error("Error parsing saved progress", e);
      }
    }
    return {};
  });

  const [nombreEstudiante, setNombreEstudiante] = useState(() => {
    return localStorage.getItem("ctc_nombre_estudiante") || "";
  });

  // Sync name changes from the workspace
  useEffect(() => {
    const handleStorageChange = () => {
      setNombreEstudiante(localStorage.getItem("ctc_nombre_estudiante") || "");
    };
    window.addEventListener("storage", handleStorageChange);
    // Periodically poll to sync name if changed in the child panel
    const interval = setInterval(handleStorageChange, 1000);
    return () => {
      window.removeEventListener("storage", handleStorageChange);
      clearInterval(interval);
    };
  }, []);

  // Sync progress to LocalStorage
  useEffect(() => {
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(progreso));
  }, [progreso]);

  // Handler to update progress of a single activity
  const handleUpdateProgreso = (actividadId: string, actividadProgreso: ProgresoActividad) => {
    setProgreso((prev) => ({
      ...prev,
      [actividadId]: actividadProgreso,
    }));
  };

  // Helper to count completed activities in the active route
  const actividadesDeRuta = actividades.filter((a) => a.ruta === rutaSeleccionada);
  const completadasCount = actividadesDeRuta.filter((a) => progreso[a.id]?.completada).length;

  const handleResetTodo = () => {
    if (
      confirm(
        "¿Estás seguro de que deseas reiniciar TODO tu progreso en el módulo? Esto borrará todas tus reflexiones y autoevaluaciones guardadas."
      )
    ) {
      setProgreso({});
      localStorage.removeItem(LOCAL_STORAGE_KEY);
      alert("¡Módulo reiniciado con éxito!");
    }
  };

  return (
    <div className="min-h-screen bg-[#fcfbfe] text-slate-900 pb-20 selection:bg-violet-100 selection:text-violet-900">
      
      {/* Dynamic Navigation Bar */}
      <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-150/80" id="main-header">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          
          {/* Brand Logo & Name */}
          <div className="flex items-center gap-3">
            <div className="bg-gradient-to-br from-violet-600 to-indigo-600 text-white p-2.5 rounded-xl shadow-md flex items-center justify-center">
              <GraduationCap className="w-5.5 h-5.5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-extrabold text-base tracking-tight font-display text-slate-900 leading-none">
                  Módulo de IA
                </span>
                <span className="bg-violet-100 text-violet-700 text-[10px] font-bold px-1.5 py-0.5 rounded-md font-mono">
                  CTC
                </span>
              </div>
              <span className="text-[10px] text-slate-500 font-bold uppercase tracking-wider block mt-1">
                Ruta de Práctica Libre
              </span>
            </div>
          </div>

          {/* Navigation metadata */}
          <div className="flex items-center gap-4">
            <button
              onClick={handleResetTodo}
              title="Reiniciar todo el progreso"
              className="p-2 rounded-xl text-slate-400 hover:text-rose-600 hover:bg-rose-50 border border-transparent hover:border-rose-100 transition-all cursor-pointer"
            >
              <RefreshCw className="w-4.5 h-4.5" />
            </button>
          </div>
        </div>
      </header>

      {/* Main Container */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8 space-y-8">
        
        {/* If an activity is selected, render the VistaActividad panel */}
        {actividadSeleccionada ? (
          <VistaActividad
            actividad={actividadSeleccionada}
            progreso={progreso[actividadSeleccionada.id]}
            onUpdateProgreso={handleUpdateProgreso}
            onBack={() => setActividadSeleccionada(null)}
          />
        ) : (
          /* Dashboard Main view */
          <div className="space-y-8 animate-fade-in">
            
            {/* 1. Global Progress Card */}
            <BarraProgreso
              completadasCount={completadasCount}
              totalCount={actividadesDeRuta.length}
              nombreEstudiante={nombreEstudiante}
            />

            {/* ¿Qué es esto? Intro Section */}
            <div className="bg-white rounded-3xl border border-slate-150 p-6 md:p-8 relative overflow-hidden shadow-sm" id="intro-que-es-esto">
              <div className="absolute right-0 top-0 w-24 h-24 bg-gradient-to-br from-violet-500/10 to-indigo-500/10 rounded-full blur-2xl -z-10" />
              <div className="flex items-start gap-4">
                <div className="bg-violet-50 text-violet-600 p-3 rounded-2xl border border-violet-100 flex items-center justify-center shrink-0">
                  <Sparkles className="w-6 h-6 animate-pulse" />
                </div>
                <div className="space-y-2">
                  <h3 className="text-xl font-extrabold text-slate-900 tracking-tight font-display">
                    ¿Qué es esto? 🤔
                  </h3>
                  <p className="text-sm text-slate-500 leading-relaxed font-semibold max-w-4xl">
                    ¡Hola! Este es tu espacio para practicar y experimentar con Inteligencia Artificial real. Aquí no hay exámenes aburridos: vas a interactuar con las mejores herramientas del mundo para potenciar tus tareas, crear cosas asombrosas y aprender a decidir por ti mismo en qué tecnologías confiar.
                  </p>
                </div>
              </div>
            </div>

            {/* 2. Route Navigation Selector (Tabs) */}
            <div className="space-y-4">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-2">
                <div>
                  <h3 className="text-xl font-extrabold text-slate-900 tracking-tight font-display">
                    Conviértete en un PRO usando la IA
                  </h3>
                  <p className="text-xs text-slate-500 font-medium">
                    Cada nivel profundiza con mayor complejidad y retos de práctica creativa.
                  </p>
                </div>
              </div>
              
              <TabsRuta
                rutaActiva={rutaSeleccionada}
                onChangeRuta={setRutaSeleccionada}
              />
            </div>

            {/* 3. Grid of Activities in selected route */}
            <div className="space-y-4">
              <div>
                <h3 className="text-xl font-extrabold text-slate-900 tracking-tight font-display">
                  Actividades Disponibles
                </h3>
                <p className="text-xs text-slate-500 font-medium">
                  Elige una actividad para comenzar. Desarrollarás una práctica libre en cada una.
                </p>
              </div>

              {actividadesDeRuta.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6" id="actividades-grid">
                  {actividadesDeRuta.map((actividad) => (
                    <TarjetaActividad
                      key={actividad.id}
                      actividad={actividad}
                      progreso={progreso[actividad.id]}
                      onClick={() => setActividadSeleccionada(actividad)}
                    />
                  ))}
                </div>
              ) : (
                <div className="bg-slate-50 border border-slate-100 rounded-2xl p-10 text-center space-y-3">
                  <div className="w-12 h-12 bg-slate-200 text-slate-500 rounded-full flex items-center justify-center mx-auto">
                    <Sparkles className="w-6 h-6" />
                  </div>
                  <h4 className="font-bold text-slate-800">Próximamente</h4>
                  <p className="text-xs text-slate-500 max-w-sm mx-auto leading-relaxed">
                    Las actividades de esta ruta se agregarán en las siguientes fases del módulo educativo de Crack The Code.
                  </p>
                </div>
              )}
            </div>

            {/* 4. Methodological Guidelines Box */}
            <InstruccionesMetodologicas />

          </div>
        )}
      </main>
    </div>
  );
}
