import React from "react";
import { Sparkles, Compass, MessageSquare, Heart } from "lucide-react";

export default function InstruccionesMetodologicas() {
  const pilares = [
    {
      titulo: "1. Cero Estrés, Cero Notas",
      desc: "Esto no es un examen de memoria. Es un espacio para que experimentes libremente con la IA aplicada a cosas reales que te importan en tu día a día.",
      icon: Heart,
      color: "text-rose-600 bg-rose-50 border-rose-100",
    },
    {
      titulo: "2. Explora con Libertad",
      desc: "Prueba las herramientas sugeridas o las que ya uses en tu celular. No hay respuestas correctas o incorrectas, solo diferentes formas de crear.",
      icon: Compass,
      color: "text-violet-600 bg-violet-50 border-violet-100",
    },
    {
      titulo: "3. Comparte tu Magia",
      desc: "No tienes que entregar archivos obligatorios. Si creas algo genial, te animamos a compartirlo con tus amigos y en el Foro de Campus CTC.",
      icon: MessageSquare,
      color: "text-teal-600 bg-teal-50 border-teal-100",
    },
  ];

  return (
    <div className="bg-white rounded-3xl border border-slate-150 p-6 md:p-8" id="metodologia-caja">
      <div className="flex items-center gap-3 mb-6">
        <div className="p-2 rounded-xl bg-violet-50 text-violet-600 border border-violet-100">
          <Sparkles className="w-5 h-5" />
        </div>
        <div>
          <h3 className="text-xl font-extrabold text-slate-900 tracking-tight leading-none font-display">
            Recomendaciones Generales
          </h3>
          <p className="text-xs text-slate-500 font-medium mt-1">
            Sácale el máximo provecho a tu espacio de experimentación digital
          </p>
        </div>
      </div>

      {/* Pillars Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {pilares.map((p, idx) => {
          const Icono = p.icon;
          return (
            <div key={idx} className="flex flex-col gap-3 p-5 rounded-2xl border border-slate-100 bg-slate-50/30">
              <div className={`p-2 w-10 h-10 rounded-xl border flex items-center justify-center ${p.color}`}>
                <Icono className="w-5 h-5" />
              </div>
              <h4 className="font-bold text-slate-800 text-sm">{p.titulo}</h4>
              <p className="text-xs text-slate-500 leading-relaxed font-medium">{p.desc}</p>
            </div>
          );
        })}
      </div>

      {/* Classroom Tips Banner */}
      <div className="mt-6 bg-gradient-to-r from-violet-500/5 to-indigo-500/5 p-4 rounded-2xl border border-violet-100/40 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs">
        <div className="flex items-start sm:items-center gap-2.5">
          <div className="bg-violet-100 text-violet-700 p-1 rounded-full shrink-0">
            <MessageSquare className="w-4 h-4" />
          </div>
          <p className="text-slate-600 leading-relaxed font-medium">
            <strong>¿Quieres inspirar a la comunidad?</strong> Al completar cualquier práctica libre, tómale una captura de pantalla y publícala con una breve reflexión en el <strong>Foro de Campus CTC</strong>. ¡Queremos ver qué cosas asombrosas logras!
          </p>
        </div>
      </div>
    </div>
  );
}
