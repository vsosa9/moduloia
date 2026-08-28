import React, { useState, useEffect } from "react";
import { 
  ArrowLeft, 
  Wrench, 
  AlertCircle, 
  CheckCircle2, 
  HelpCircle,
  ChevronDown,
  ChevronUp,
  RotateCcw,
  Sparkles,
  Share2,
  Play,
  Pause,
  Music,
  Tv,
  Volume2,
  Users,
  Check,
  Award,
  Smartphone,
  Send,
  Layers,
  Bot,
  User,
  Search,
  Heart,
  MessageCircle,
  Bookmark,
  FileText,
  Compass,
  ExternalLink
} from "lucide-react";
import { Actividad, ProgresoActividad } from "../types";
import { musicSynthesizer } from "../utils/audioSynth";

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

const realPlatformScreenshots: Record<string, string> = {
  A2: claudeAiUiMockup,
  A3: capcutEditorMockup,
  B2: perplexityUiMockup,
  B3: claudeAiUiMockup,
  C2: capcutEditorMockup,
  C3: canvaAiUiMockup,
  D2: geminiDocsMockup,
  D3: makeScenarioMockup,
  E2: canvaAiUiMockup,
  E3: notebookLmUiMockup,
};

const getObjetivoActividad = (id: string): string => {
  switch (id) {
    case "A1": return "Lo que vas a lograr: aprender a hablarle a la IA para que me entienda";
    case "B1": return "Lo que vas a lograr: comparar tres IAs y decidir en cuál confiar más";
    case "C1": return "Lo que vas a lograr: crear mi propia canción urbana usando inteligencia artificial";
    case "D1": return "Lo que vas a lograr: armar un podcast completo sin necesidad de grabarlo";
    case "E1": return "Lo que vas a lograr: descubrir qué sabe TikTok sobre mí y mis gustos";
    case "A2": return "Lo que vas a lograr: armar mi propio kit de prompts pro para estudiar";
    case "B2": return "Lo que vas a lograr: investigar un caso real de IA y formar mi opinión";
    case "C2": return "Lo que vas a lograr: clonar mi estilo para escribir publicaciones en redes sociales";
    case "D2": return "Lo que vas a lograr: hackear mis tiempos y automatizar mis tareas de la semana";
    case "E2": return "Lo que vas a lograr: crear una noticia falsa para aprender a detectarla rápido";
    case "A3": return "Lo que vas a lograr: crear un tutorial con voz de IA para ayudar a alguien";
    case "B3": return "Lo que vas a lograr: proponer reglas reales y justas para usar IA en mi cole";
    case "C3": return "Lo que vas a lograr: diseñar una campaña visual que inspire a mi comunidad";
    case "D3": return "Lo que vas a lograr: automatizar una tarea real usando flujos inteligentes de Make";
    case "E3": return "Lo que vas a lograr: escribirle una carta al futuro analizando el impacto de la IA";
    default: return "Lo que vas a lograr: dominar de forma práctica el poder de la IA";
  }
};

const getToolSimpleDescription = (toolName: string): string => {
  const t = toolName.toLowerCase();
  if (t.includes("chatgpt")) return "El chat inteligente para generar ideas, estructurar textos y debatir.";
  if (t.includes("gemini")) return "La IA de Google con acceso directo a internet para buscar y analizar información actualizada.";
  if (t.includes("claude")) return "Un asistente de redacción avanzado ideal para escribir con estilo natural y analizar archivos.";
  if (t.includes("perplexity")) return "Un buscador potenciado por IA que responde preguntas citando fuentes reales de internet.";
  if (t.includes("suno")) return "Un generador de música súper potente que crea canciones completas con letra y voz a partir de un texto.";
  if (t.includes("udio")) return "Una herramienta increíble para crear canciones y sonidos realistas con calidad de estudio.";
  if (t.includes("notebooklm")) return "El bloc de notas inteligente de Google que resume documentos y crea charlas de audio automáticas.";
  if (t.includes("canva")) return "Una plataforma de diseño que usa IA para crear imágenes, logos y presentaciones con solo pedirlos.";
  if (t.includes("elevenlabs")) return "El mejor clonador de voz e IA de narración para dar vida a cualquier guion de texto.";
  if (t.includes("capcut")) return "Un editor de video facilísimo que automatiza subtítulos y efectos visuales de forma rápida.";
  if (t.includes("make")) return "Un constructor visual para conectar aplicaciones y automatizar tareas repetitivas sin programar.";
  if (t.includes("tiktok")) return "La red social de videos cortos donde el algoritmo aprende de tus gustos cada segundo.";
  if (t.includes("instagram")) return "La plataforma visual de fotos y videos donde las marcas buscan llamar tu atención.";
  if (t.includes("youtube")) return "El buscador de video más grande del mundo que te recomienda qué ver según tus hábitos.";
  if (t.includes("docs") || t.includes("documentos")) return "El procesador de textos en la nube de Google para escribir y dar formato a tus trabajos.";
  if (t.includes("forms") || t.includes("formularios")) return "Una herramienta para crear encuestas y recolectar opiniones de personas reales.";
  if (t.includes("sheets") || t.includes("planillas")) return "Las hojas de cálculo inteligentes de Google para organizar datos y hacer cuentas rápidas.";
  if (t.includes("gmail") || t.includes("correo")) return "El correo de Google para enviar tus trabajos formalmente a tus profesores.";
  if (t.includes("copilot")) return "El copiloto inteligente de Microsoft integrado en Office para redactar y buscar ideas.";
  if (t.includes("firefly")) return "La IA generativa de Adobe experta en crear ilustraciones de alta calidad con palabras sencillas.";
  return "Una potente herramienta tecnológica para facilitar tu aprendizaje y potenciar tu creatividad.";
};

const getScreenshotToolName = (id: string, defaultTool: string): string => {
  switch (id) {
    case "A2": return "Claude";
    case "A3": return "CapCut";
    case "B2": return "Perplexity";
    case "B3": return "Claude";
    case "C2": return "CapCut";
    case "C3": return "Canva";
    case "D2": return "Gemini Docs";
    case "D3": return "Make";
    case "E2": return "Canva";
    case "E3": return "NotebookLM";
    default: return defaultTool;
  }
};

const renderBrandIconSVG = (toolName: string) => {
  const t = toolName.toLowerCase();
  
  // 1. ChatGPT
  if (t.includes("chatgpt")) {
    return (
      <svg className="w-4 h-4 text-[#10a37f] shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
      </svg>
    );
  }
  
  // 2. Gemini
  if (t.includes("gemini")) {
    return (
      <svg className="w-4 h-4 shrink-0 animate-pulse" viewBox="0 0 24 24" fill="none">
        <path d="M12 3c.13 4.25 3.62 7.74 7.87 7.87a8.005 8.005 0 0 1-7.87 7.87C11.87 14.49 8.38 11 4.13 10.87c4.25-.13 7.74-3.62 7.87-7.87z" fill="url(#geminiGrad)" />
        <defs>
          <linearGradient id="geminiGrad" x1="4.13" y1="10.87" x2="19.87" y2="10.87" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#4c8cf5" />
            <stop offset="50%" stopColor="#9b72f3" />
            <stop offset="100%" stopColor="#e5768d" />
          </linearGradient>
        </defs>
      </svg>
    );
  }
  
  // 3. Claude
  if (t.includes("claude")) {
    return (
      <svg className="w-4 h-4 text-[#D97757] shrink-0" fill="currentColor" viewBox="0 0 24 24">
        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 16h-2v-2h2v2zm2.07-7.75l-.9.92C13.45 11.9 13 12.5 13 14h-2v-.5c0-1.1.45-2.1 1.17-2.83l1.24-1.26c.37-.36.59-.86.59-1.41 0-1.1-.9-2-2-2s-2 .9-2 2H7c0-2.76 2.24-5 5-5s5 2.24 5 5c0 1.04-.42 1.99-1.07 2.75z" />
      </svg>
    );
  }
  
  // 4. Perplexity
  if (t.includes("perplexity")) {
    return (
      <svg className="w-4 h-4 text-[#19A2B8] shrink-0" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v18M3 12h18M5.636 5.636l12.728 12.728M5.636 18.364L18.364 5.636" />
        <circle cx="12" cy="12" r="4.5" fill="none" stroke="currentColor" strokeWidth="2.5" />
      </svg>
    );
  }
  
  // 5. Suno
  if (t.includes("suno")) {
    return (
      <svg className="w-4 h-4 text-yellow-400 shrink-0" fill="currentColor" viewBox="0 0 24 24">
        <circle cx="12" cy="12" r="4" />
        <path d="M12 2a1 1 0 0 1 1 1v2a1 1 0 0 1-2 0V3a1 1 0 0 1 1-1zm0 16a1 1 0 0 1 1 1v2a1 1 0 0 1-2 0v-2a1 1 0 0 1 1-1zM2 12a1 1 0 0 1 1-1h2a1 1 0 0 1 0 2H3a1 1 0 0 1-1-1zm16 0a1 1 0 0 1 1-1h2a1 1 0 0 1 0 2h-2a1 1 0 0 1-1-1zM4.93 4.93a1 1 0 0 1 1.41 0l1.42 1.41a1 1 0 1 1-1.42 1.42L4.93 6.34a1 1 0 0 1 0-1.41zm11.31 11.31a1 1 0 0 1 1.42 0l1.41 1.42a1 1 0 0 1-1.41 1.41l-1.42-1.41a1 1 0 0 1 0-1.42zM4.93 19.07a1 1 0 0 1 0-1.41l1.41-1.42a1 1 0 1 1 1.42 1.42l-1.41 1.41a1 1 0 0 1-1.42 0zm11.31-11.31a1 1 0 0 1 0-1.42l1.42-1.41a1 1 0 0 1 1.41 1.42l-1.41 1.41a1 1 0 0 1-1.42 0z" />
      </svg>
    );
  }
  
  // 6. Udio
  if (t.includes("udio")) {
    return (
      <svg className="w-4 h-4 text-[#FF3366] shrink-0" fill="currentColor" viewBox="0 0 24 24">
        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 14.5c-2.49 0-4.5-2.01-4.5-4.5S9.51 7.5 12 7.5s4.5 2.01 4.5 4.5-2.01 4.5-4.5 4.5zm0-5.5c-.55 0-1 .45-1 1s.45 1 1 1 1-.45 1-1-.45-1-1-1z" />
      </svg>
    );
  }
  
  // 7. NotebookLM
  if (t.includes("notebooklm")) {
    return (
      <svg className="w-4 h-4 text-[#00A88F] shrink-0" fill="currentColor" viewBox="0 0 24 24">
        <path d="M19 2H6a3 3 0 0 0-3 3v14a3 3 0 0 0 3 3h13a1 1 0 0 0 1-1V3a1 1 0 0 0-1-1zm-1 18H6a1 1 0 0 1-1-1v-1h13v2zm0-4H5V5a1 1 0 0 1 1-1h12v12z" />
        <path d="M8 7h6v1.5H8zm0 3h8v1.5H8zm0 3h5v1.5H8z" />
      </svg>
    );
  }
  
  // 8. Canva
  if (t.includes("canva")) {
    return (
      <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24" fill="none">
        <circle cx="12" cy="12" r="10" fill="url(#canvaGrad)" />
        <path d="M15.5 10.5c-.5-1-1.8-1.5-3-1.2-1.3.3-2.2 1.4-2.2 2.7 0 1.5 1.1 2.5 2.7 2.5 1.2 0 2-.5 2.5-1.1M9 14.5l1.5-3" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        <defs>
          <linearGradient id="canvaGrad" x1="2" y1="2" x2="22" y2="22" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#00c4cc" />
            <stop offset="100%" stopColor="#7d2ae8" />
          </linearGradient>
        </defs>
      </svg>
    );
  }
  
  // 9. ElevenLabs
  if (t.includes("elevenlabs")) {
    return (
      <svg className="w-4 h-4 text-amber-400 shrink-0" fill="none" stroke="currentColor" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
        <path d="M2 10v4M6 6v12M10 3v18M14 8v8M18 5v14M22 10v4" />
      </svg>
    );
  }
  
  // 10. CapCut
  if (t.includes("capcut")) {
    return (
      <svg className="w-4 h-4 text-cyan-400 shrink-0" fill="currentColor" viewBox="0 0 24 24">
        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 14.5v-9l6 4.5-6 4.5z" />
      </svg>
    );
  }
  
  // 11. Make.com / Make
  if (t.includes("make")) {
    return (
      <svg className="w-4 h-4 text-violet-400 shrink-0" fill="currentColor" viewBox="0 0 24 24">
        <circle cx="6" cy="12" r="3" />
        <circle cx="18" cy="6" r="3" />
        <circle cx="18" cy="18" r="3" />
        <path d="M8.5 10.5l6.5-3.5M8.5 13.5l6.5 3.5" stroke="currentColor" strokeWidth="2" />
      </svg>
    );
  }
  
  // 12. TikTok
  if (t.includes("tiktok")) {
    return (
      <svg className="w-4 h-4 text-slate-200 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round">
        <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5" />
      </svg>
    );
  }
  
  // 13. Instagram
  if (t.includes("instagram")) {
    return (
      <svg className="w-4 h-4 text-pink-400 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round">
        <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
        <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
      </svg>
    );
  }
  
  // 14. YouTube
  if (t.includes("youtube")) {
    return (
      <svg className="w-4 h-4 text-red-500 shrink-0" viewBox="0 0 24 24" fill="currentColor">
        <path d="M23.498 6.163a3.003 3.003 0 0 0-2.11-2.11C19.517 3.545 12 3.545 12 3.545s-7.517 0-9.388.507a3.003 3.003 0 0 0-2.11 2.11C0 8.033 0 12 0 12s0 3.967.502 5.837a3.003 3.003 0 0 0 2.11 2.11c1.871.507 9.388.507 9.388.507s7.517 0 9.388-.507a3.003 3.003 0 0 0 2.11-2.11C24 15.967 24 12 24 12s0-3.967-.502-5.837z" />
        <polygon points="9.545 15.568 15.818 12 9.545 8.432 9.545 15.568" fill="white" />
      </svg>
    );
  }
  
  // 15. Google Docs
  if (t.includes("docs") || t.includes("documentos")) {
    return (
      <svg className="w-4 h-4 text-blue-400 shrink-0" fill="currentColor" viewBox="0 0 24 24">
        <path d="M14 2H6c-1.1 0-1.99.9-1.99 2L4 20c0 1.1.89 2 1.99 2H18c1.1 0 2-.9 2-2V8l-6-6zm2 16H8v-2h8v2zm0-4H8v-2h8v2zm-3-5V3.5L18.5 9H13z" />
      </svg>
    );
  }
  
  // 16. Google Forms / Formularios
  if (t.includes("forms") || t.includes("formularios")) {
    return (
      <svg className="w-4 h-4 text-purple-400 shrink-0" fill="currentColor" viewBox="0 0 24 24">
        <path d="M14 2H6c-1.1 0-1.99.9-1.99 2L4 20c0 1.1.89 2 1.99 2H18c1.1 0 2-.9 2-2V8l-6-6zm-2 16c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2zm2-5H10v-2h4v2zm0-4H10V7h4v2z" />
      </svg>
    );
  }
  
  // 17. Google Sheets / Planillas
  if (t.includes("sheets") || t.includes("planillas")) {
    return (
      <svg className="w-4 h-4 text-emerald-400 shrink-0" fill="currentColor" viewBox="0 0 24 24">
        <path d="M14 2H6c-1.1 0-1.99.9-1.99 2L4 20c0 1.1.89 2 1.99 2H18c1.1 0 2-.9 2-2V8l-6-6zm-1 7V3.5L18.5 9H13zm-1 4H8v-2h4v2zm0 4H8v-2h4v2zm4-4h-2v-2h2v2zm0 4h-2v-2h2v2z" />
      </svg>
    );
  }
  
  // 18. Gmail / Correo
  if (t.includes("gmail") || t.includes("correo")) {
    return (
      <svg className="w-4 h-4 text-red-400 shrink-0" fill="currentColor" viewBox="0 0 24 24">
        <path d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z" />
      </svg>
    );
  }

  // 19. Copilot
  if (t.includes("copilot")) {
    return (
      <svg className="w-4 h-4 text-indigo-400 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 2a10 10 0 0 1 10 10v4a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-4A10 10 0 0 1 12 2z" />
        <path d="M12 18V12" />
      </svg>
    );
  }

  // 20. Firefly
  if (t.includes("firefly")) {
    return (
      <svg className="w-4 h-4 text-red-400 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
      </svg>
    );
  }

  return (
    <span className="text-xs">⚙️</span>
  );
};

const getToolUrl = (toolName: string): string => {
  const t = toolName.toLowerCase();
  if (t.includes("chatgpt")) return "https://chatgpt.com";
  if (t.includes("gemini")) return "https://gemini.google.com";
  if (t.includes("claude")) return "https://claude.ai";
  if (t.includes("copilot")) return "https://copilot.microsoft.com";
  if (t.includes("perplexity")) return "https://perplexity.ai";
  if (t.includes("suno")) return "https://suno.com";
  if (t.includes("udio")) return "https://udio.com";
  if (t.includes("notebooklm")) return "https://notebooklm.google";
  if (t.includes("canva")) return "https://canva.com";
  if (t.includes("firefly")) return "https://firefly.adobe.com";
  if (t.includes("elevenlabs")) return "https://elevenlabs.io";
  if (t.includes("capcut")) return "https://capcut.com";
  if (t.includes("make")) return "https://make.com";
  if (t.includes("tiktok")) return "https://tiktok.com";
  if (t.includes("instagram")) return "https://instagram.com";
  if (t.includes("youtube")) return "https://youtube.com";
  if (t.includes("forms") || t.includes("formularios")) return "https://docs.google.com/forms";
  if (t.includes("sheets") || t.includes("planillas")) return "https://docs.google.com/spreadsheets";
  if (t.includes("docs") || t.includes("documentos")) return "https://docs.google.com";
  if (t.includes("gmail") || t.includes("correo")) return "https://mail.google.com";
  return "#";
};

const renderToolBadges = (herramientas: string[]) => {
  const allTools: string[] = [];
  herramientas.forEach(h => {
    if (h.toLowerCase().includes(" o ")) {
      h.split(/\s+o\s+/i).forEach(part => allTools.push(part.trim()));
    } else {
      allTools.push(h.trim());
    }
  });

  return (
    <div className="flex flex-wrap gap-1.5 mt-1">
      {allTools.map((tool, idx) => {
        const t = tool.toLowerCase();
        let bg = "bg-white/10 text-white border-white/20";
        
        if (t.includes("chatgpt")) {
          bg = "bg-emerald-500/20 text-emerald-200 border-emerald-500/30 hover:bg-emerald-500/30";
        } else if (t.includes("gemini")) {
          bg = "bg-blue-500/25 text-blue-200 border-blue-400/30 hover:bg-blue-500/35";
        } else if (t.includes("claude")) {
          bg = "bg-orange-500/20 text-orange-200 border-orange-500/30 hover:bg-orange-500/30";
        } else if (t.includes("copilot")) {
          bg = "bg-indigo-500/20 text-indigo-200 border-indigo-500/30 hover:bg-indigo-500/30";
        } else if (t.includes("perplexity")) {
          bg = "bg-cyan-500/20 text-cyan-200 border-cyan-500/30 hover:bg-cyan-500/30";
        } else if (t.includes("suno")) {
          bg = "bg-yellow-500/20 text-yellow-200 border-yellow-500/30 hover:bg-yellow-500/30";
        } else if (t.includes("udio")) {
          bg = "bg-rose-500/20 text-rose-200 border-rose-500/30 hover:bg-rose-500/30";
        } else if (t.includes("notebooklm")) {
          bg = "bg-teal-500/20 text-teal-200 border-teal-500/30 hover:bg-teal-500/30";
        } else if (t.includes("canva")) {
          bg = "bg-purple-500/20 text-purple-200 border-purple-500/30 hover:bg-purple-500/30";
        } else if (t.includes("firefly")) {
          bg = "bg-red-500/20 text-red-200 border-red-500/30 hover:bg-red-500/30";
        } else if (t.includes("tiktok")) {
          bg = "bg-slate-800 text-slate-100 border-slate-700 hover:bg-slate-750";
        } else if (t.includes("instagram")) {
          bg = "bg-pink-600/25 text-pink-200 border-pink-500/30 hover:bg-pink-600/35";
        } else if (t.includes("youtube")) {
          bg = "bg-red-500/25 text-red-200 border-red-500/30 hover:bg-red-500/35";
        } else if (t.includes("elevenlabs")) {
          bg = "bg-amber-500/20 text-amber-200 border-amber-500/30 hover:bg-amber-500/30";
        } else if (t.includes("capcut")) {
          bg = "bg-cyan-500/20 text-cyan-200 border-cyan-500/30 hover:bg-cyan-500/30";
        } else if (t.includes("make")) {
          bg = "bg-violet-500/20 text-violet-200 border-violet-500/30 hover:bg-violet-500/30";
        } else if (t.includes("docs") || t.includes("documentos")) {
          bg = "bg-blue-600/20 text-blue-200 border-blue-500/30 hover:bg-blue-600/30";
        } else if (t.includes("forms") || t.includes("formularios")) {
          bg = "bg-purple-600/20 text-purple-200 border-purple-500/30 hover:bg-purple-600/30";
        } else if (t.includes("sheets") || t.includes("planillas")) {
          bg = "bg-emerald-600/20 text-emerald-200 border-emerald-500/30 hover:bg-emerald-600/30";
        } else if (t.includes("gmail") || t.includes("correo")) {
          bg = "bg-red-600/20 text-red-200 border-red-500/30 hover:bg-red-600/30";
        }

        const url = getToolUrl(tool);

        return (
          <a
            key={idx}
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            className={`inline-flex items-center gap-1.5 text-[10px] md:text-xs font-extrabold px-2.5 py-1 rounded-xl border ${bg} transition-all duration-300 hover:scale-105 hover:shadow-lg hover:border-white/40 cursor-pointer`}
            title={`Ir a la página oficial de ${tool}`}
          >
            {renderBrandIconSVG(tool)}
            <span>{tool}</span>
            <ExternalLink className="w-2.5 h-2.5 opacity-60 ml-0.5" />
          </a>
        );
      })}
    </div>
  );
};

const renderBrowserFrame = (url: string, platformName: string, children: React.ReactNode) => {
  return (
    <div className="bg-slate-950 rounded-2xl overflow-hidden border border-slate-800 shadow-md text-slate-200">
      <div className="bg-slate-900/95 px-3 py-2 flex items-center justify-between border-b border-slate-950 text-[10px] font-mono">
        <div className="flex items-center gap-1.5">
          <div className="w-2 h-2 rounded-full bg-rose-500" />
          <div className="w-2 h-2 rounded-full bg-amber-500" />
          <div className="w-2 h-2 rounded-full bg-emerald-500" />
          <span className="ml-2 font-black text-slate-300 uppercase tracking-wider text-[8px]">{platformName}</span>
        </div>
        <div className="bg-slate-950/60 px-4 py-0.5 rounded-md text-[9px] text-slate-400 w-48 truncate text-center border border-white/5 font-semibold">
          {url}
        </div>
        <div className="w-12" />
      </div>
      <div className="p-4 bg-slate-900/25">
        {children}
      </div>
    </div>
  );
};

const renderPasoVisualGuide = (actividadId: string, pasoIndex: number, actividad?: Actividad, respuestasReflexion: any = {}, handleInputChange: any = () => {}) => {
  if (actividadId === "A1") {
    switch (pasoIndex) {
      case 0:
        return (
          <div className="space-y-3.5 font-sans">
            <span className="text-[9px] bg-violet-100 text-violet-700 font-black px-2.5 py-0.5 rounded-full uppercase tracking-wider">
              Paso 1: Elige tu Reto Escolar
            </span>
            <p className="text-[11px] text-slate-500 font-bold leading-relaxed">
              Elige una situación de tu día a día. Así se estructurará de forma divertida:
            </p>
            <div className="flex flex-col gap-2">
              <div className="border border-violet-150 bg-violet-50/40 p-3 rounded-2xl text-left">
                <div className="text-xs font-black text-violet-800">📚 Explicar Biología (Recomendado)</div>
                <div className="text-[10px] text-slate-600 mt-1 leading-relaxed font-semibold">Pídele a la IA que use analogías de Minecraft o Fortnite para retener el tema de inmediato sin memorizar.</div>
              </div>
              <div className="border border-teal-150 bg-teal-50/40 p-3 rounded-2xl text-left">
                <div className="text-xs font-black text-teal-800">✉️ Correo Formal al Profesor</div>
                <div className="text-[10px] text-slate-600 mt-1 leading-relaxed font-semibold">¿Necesitas pedir una prórroga para una entrega? Configura el tono formal ideal para tu docente.</div>
              </div>
              <div className="border border-amber-150 bg-amber-50/40 p-3 rounded-2xl text-left">
                <div className="text-xs font-black text-amber-800">💡 Proyecto de Ciencias</div>
                <div className="text-[10px] text-slate-600 mt-1 leading-relaxed font-semibold">Genera ideas locas e innovadoras basadas en sustentabilidad que sorprendan a todo tu salón.</div>
              </div>
            </div>
          </div>
        );
      case 1:
        return (
          <div className="space-y-3.5 font-sans">
            <span className="text-[9px] bg-red-100 text-red-700 font-black px-2.5 py-0.5 rounded-full uppercase tracking-wider">
              Paso 2: Ronda 1 (Pregunta aburrida y genérica)
            </span>
            <p className="text-[11px] text-slate-500 font-bold leading-relaxed">
              Esto es lo que el 90% de los estudiantes hace, y por eso obtienen resúmenes planos de Wikipedia:
            </p>
            
            {renderBrowserFrame(
              "https://chatgpt.com/ronda1",
              "ChatGPT v4.0 (Ronda Básica)",
              <div className="space-y-3 text-left text-xs font-sans">
                <div className="space-y-1">
                  <div className="text-[8px] font-black text-slate-400 flex items-center gap-1 uppercase">
                    <User className="w-3 h-3 text-slate-400" /> Tú:
                  </div>
                  <div className="bg-slate-800/80 p-2.5 rounded-xl text-slate-200 border border-white/5 font-semibold">
                    "Explícame la fotosíntesis fácil"
                  </div>
                </div>

                <div className="space-y-1">
                  <div className="text-[8px] font-black text-emerald-400 flex items-center gap-1 uppercase">
                    <Bot className="w-3 h-3 text-emerald-400 animate-pulse" /> ChatGPT:
                  </div>
                  <div className="bg-slate-950 p-3 rounded-xl text-slate-400 text-[10px] border border-white/5 leading-relaxed font-medium">
                    "La fotosíntesis es el proceso químico que se produce en las plantas con clorofila y permite, gracias a la energía de la luz, transformar sustratos inorgánicos en materia orgánica rica en energía..."
                  </div>
                </div>
              </div>
            )}

            <div className="bg-red-50 border border-red-150 p-3 rounded-xl flex items-center gap-2 text-red-800 text-[10px] font-black">
              <span>⚠️</span>
              <span>¡La respuesta es súper aburrida e incomprensible! Así no pasarás un examen real.</span>
            </div>
          </div>
        );
      case 2:
        return (
          <div className="space-y-3.5 font-sans">
            <span className="text-[9px] bg-emerald-100 text-emerald-700 font-black px-2.5 py-0.5 rounded-full uppercase tracking-wider">
              Paso 3: Ronda 2 (Fórmula de Superpoderes)
            </span>
            <p className="text-[11px] text-slate-500 font-bold leading-relaxed">
              Aplica la técnica secreta de los prompters. Estructura tu orden con estos pilares apilados:
            </p>

            <div className="border border-violet-200 bg-violet-50/20 rounded-2xl p-4 space-y-3 text-left">
              <div className="text-[10px] text-violet-700 font-black uppercase tracking-wider">La fórmula secreta:</div>
              <div className="flex flex-col gap-2.5">
                <div className="bg-white p-3 rounded-xl border border-violet-100 flex items-start gap-2.5">
                  <span className="bg-indigo-600 text-white font-black text-[9px] px-2 py-0.5 rounded-md uppercase shrink-0 mt-0.5">🎭 ROL</span>
                  <div>
                    <h5 className="text-xs font-black text-slate-800">Dale una personalidad</h5>
                    <p className="text-[10px] text-slate-500 font-semibold">"Actúa como un profesor streamer con humor y amante de Minecraft"</p>
                  </div>
                </div>
                <div className="bg-white p-3 rounded-xl border border-violet-100 flex items-start gap-2.5">
                  <span className="bg-purple-600 text-white font-black text-[9px] px-2 py-0.5 rounded-md uppercase shrink-0 mt-0.5">🎯 META</span>
                  <div>
                    <h5 className="text-xs font-black text-slate-800">Sé ultra específico</h5>
                    <p className="text-[10px] text-slate-500 font-semibold">"Explícame cómo funciona la clorofila paso a paso"</p>
                  </div>
                </div>
                <div className="bg-white p-3 rounded-xl border border-violet-100 flex items-start gap-2.5">
                  <span className="bg-teal-600 text-white font-black text-[9px] px-2 py-0.5 rounded-md uppercase shrink-0 mt-0.5">📋 FORMATO</span>
                  <div>
                    <h5 className="text-xs font-black text-slate-800">Pide una estructura</h5>
                    <p className="text-[10px] text-slate-500 font-semibold">"Escríbelo en 3 puntos clave con emojis y palabras sencillas"</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-emerald-50 border border-emerald-150 p-2.5 rounded-xl flex items-center gap-2 text-emerald-800 text-[10px] font-black">
              <span>⚡</span>
              <span>¡Obligas a la IA a darte una respuesta 10 veces más divertida y comprensible!</span>
            </div>

            <div className="mt-4 overflow-hidden rounded-2xl border border-slate-200/80 shadow-md bg-white text-slate-800">
              <div className="bg-slate-900 px-3 py-2 flex items-center justify-between text-[9px] text-slate-300 font-mono">
                <div className="flex items-center gap-1.5">
                  <svg className="w-3.5 h-3.5 text-emerald-400 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                  </svg>
                  <span className="font-bold">PROMPT BATTLE: PLATAFORMAS EN ACCIÓN</span>
                </div>
                <span className="text-[8px] bg-slate-800 px-2 py-0.5 rounded text-slate-400 font-semibold uppercase">ChatGPT vs Claude</span>
              </div>
              <img 
                src={promptBattleMockup} 
                alt="ChatGPT & Claude Prompt Battle Interface Mockup" 
                referrerPolicy="no-referrer"
                className="w-full object-cover aspect-video"
              />
              <div className="p-2.5 bg-slate-50 border-t border-slate-150 text-[10px] text-slate-500 italic text-center font-semibold">
                La fórmula de superpoderes (Rol + Meta + Formato) transforma respuestas aburridas en explicaciones didácticas y entretenidas.
              </div>
            </div>
          </div>
        );
      case 3:
        return (
          <div className="space-y-3.5 font-sans">
            <span className="text-[9px] bg-indigo-100 text-indigo-700 font-black px-2.5 py-0.5 rounded-full uppercase tracking-wider">
              Paso 4: Ronda 3 (Hackeo y Autocrítica de IA)
            </span>
            <p className="text-[11px] text-slate-500 font-bold leading-relaxed">
              Haz que la propia IA evalúe su propio trabajo. Te sorprenderá el cambio cuando la presionas:
            </p>
            
            {renderBrowserFrame(
              "https://chatgpt.com/autocritica",
              "ChatGPT v4.0 (Modo Autocrítica)",
              <div className="space-y-3 text-left text-xs font-sans">
                <div className="space-y-1">
                  <div className="text-[8px] font-black text-slate-400 uppercase">👤 Tú:</div>
                  <div className="bg-slate-800/80 p-2.5 rounded-xl text-slate-200 border border-white/5 font-mono italic">
                    "Critica tu respuesta anterior. ¿Qué omitiste de la fotosíntesis? Hazla más graciosa para alguien de 15 años."
                  </div>
                </div>
                <div className="space-y-1">
                  <div className="text-[8px] font-black text-emerald-400 uppercase">🤖 ChatGPT:</div>
                  <div className="bg-slate-950 p-3 rounded-xl text-slate-300 text-[10px] border border-white/5 leading-relaxed font-medium">
                    <p className="text-amber-400 font-black mb-1">🎮 ERROR ENCONTRADO: Explicación aburrida detected.</p>
                    <p className="mb-2">"Omití el ciclo de Calvin y la fotólisis del agua. Aquí va la versión gamer:"</p>
                    <ul className="space-y-1.5 pl-1 text-slate-400">
                      <li>🍀 <strong className="text-white">Crafteo Básico:</strong> Tus bloques de construcción son el agua y el CO2...</li>
                      <li>☀️ <strong className="text-white">Energía Solar:</strong> La clorofila es el carbón que enciende el horno del servidor...</li>
                    </ul>
                  </div>
                </div>
              </div>
            )}
          </div>
        );
      case 4:
        return (
          <div className="space-y-3.5 font-sans text-center">
            <span className="text-[9px] bg-amber-100 text-amber-700 font-black px-2.5 py-0.5 rounded-full uppercase tracking-wider">
              Paso 5: Tu Aprendizaje
            </span>
            <div className="border border-dashed border-amber-300 rounded-2xl p-6 bg-amber-50/10 space-y-3">
              <div className="w-12 h-12 bg-amber-100 rounded-full flex items-center justify-center mx-auto text-amber-700 animate-bounce">
                <Award className="w-6 h-6" />
              </div>
              <h4 className="text-xs font-black text-slate-800 uppercase tracking-wide">¡Nivel Prompter Completado!</h4>
              <p className="text-[11px] text-slate-500 max-w-xs mx-auto leading-relaxed font-medium">
                Has aprendido a no conformarte con respuestas aburridas. Ve al laboratorio y pon a prueba tu ingenio en el panel derecho.
              </p>
            </div>
          </div>
        );
      default:
        return null;
    }
  }

  if (actividadId === "B1") {
    switch (pasoIndex) {
      case 0:
        return (
          <div className="space-y-3.5 font-sans">
            <span className="text-[9px] bg-violet-100 text-violet-700 font-black px-2.5 py-0.5 rounded-full uppercase tracking-wider">
              Paso 1: El Gran Dilema
            </span>
            <p className="text-[11px] text-slate-500 font-bold leading-relaxed">
              Elige una pregunta retadora sobre tecnología y sociedad para confrontar a los algoritmos:
            </p>
            <div className="flex flex-col gap-2 text-left">
              <div className="border border-slate-200 p-3.5 rounded-2xl bg-white hover:border-violet-300 transition-all cursor-pointer">
                <div className="text-xs font-black text-slate-800 flex items-center gap-1.5">
                  <span className="text-red-500">🔥</span> ¿Los algoritmos de TikTok están destruyendo nuestra atención?
                </div>
              </div>
              <div className="border border-slate-200 p-3.5 rounded-2xl bg-white hover:border-violet-300 transition-all cursor-pointer">
                <div className="text-xs font-black text-slate-800 flex items-center gap-1.5">
                  <span className="text-sky-500">💼</span> ¿Estudiar una sola carrera universitaria ya pasó de moda?
                </div>
              </div>
              <div className="border border-slate-200 p-3.5 rounded-2xl bg-white hover:border-violet-300 transition-all cursor-pointer">
                <div className="text-xs font-black text-slate-800 flex items-center gap-1.5">
                  <span className="text-amber-500">🤖</span> ¿El arte de IA reemplazará al 100% a los artistas humanos?
                </div>
              </div>
            </div>
          </div>
        );
      case 1:
        return (
          <div className="space-y-3.5 font-sans">
            <span className="text-[9px] bg-blue-100 text-blue-700 font-black px-2.5 py-0.5 rounded-full uppercase tracking-wider">
              Paso 2: Compara los Tres Cerebros de IA
            </span>
            <p className="text-[11px] text-slate-500 font-bold leading-relaxed">
              Envía la misma pregunta a las tres IAs y mira de inmediato cómo responde cada una en este simulador:
            </p>
            
            <div className="flex flex-col gap-3 text-left text-[10px]">
              {/* ChatGPT card */}
              <div className="bg-slate-950 border border-emerald-500/20 rounded-2xl p-4 space-y-2">
                <div className="flex items-center gap-1.5 border-b border-white/5 pb-1.5 font-black text-emerald-400">
                  <div className="w-4 h-4 bg-emerald-600 rounded-full flex items-center justify-center text-white text-[9px] font-black">C</div>
                  <span>ChatGPT (Opción 1 - Estructurado)</span>
                </div>
                <p className="leading-relaxed text-slate-300 font-semibold italic">
                  "Aquí tienes 3 puntos ordenados cronológicamente con viñetas para analizar el problema de forma racional y neutral..."
                </p>
              </div>
              
              {/* Gemini card */}
              <div className="bg-slate-950 border border-blue-500/20 rounded-2xl p-4 space-y-2">
                <div className="flex items-center gap-1.5 border-b border-white/5 pb-1.5 font-black text-blue-400">
                  <Sparkles className="w-3.5 h-3.5 text-blue-400" />
                  <span>Gemini (Opción 2 - Conversacional)</span>
                </div>
                <p className="leading-relaxed text-slate-300 font-semibold italic">
                  "¡Hola! Qué buena pregunta. De acuerdo con las últimas tendencias de consumo digital, este fenómeno afecta de manera cercana..."
                </p>
              </div>

              {/* Perplexity card */}
              <div className="bg-slate-950 border border-teal-500/20 rounded-2xl p-4 space-y-2">
                <div className="flex items-center gap-1.5 border-b border-white/5 pb-1.5 font-black text-teal-400">
                  <Search className="w-3.5 h-3.5 text-teal-400" />
                  <span>Perplexity (Opción 3 - Citas Académicas)</span>
                </div>
                <p className="leading-relaxed text-slate-300 font-semibold italic">
                  "De acuerdo con un estudio de la Universidad de Oxford [1] y reportes de la UNESCO [2], el índice bajó en un 42%..."
                </p>
              </div>
            </div>

            <div className="mt-4 overflow-hidden rounded-2xl border border-slate-200/80 shadow-md bg-white text-slate-800">
              <div className="bg-slate-900 px-3 py-2 flex items-center justify-between text-[9px] text-slate-300 font-mono">
                <div className="flex items-center gap-1.5">
                  <svg className="w-3.5 h-3.5 text-blue-400 animate-pulse shrink-0" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 2c0 5.523 4.477 10 10 10-5.523 0-10 4.477-10 10-5.523 0-10-4.477-10-10 0-5.523 4.477-10 10-10z" />
                  </svg>
                  <span className="font-bold">CONFRONTANDO LOS TRES CEREBROS DE IA</span>
                </div>
                <span className="text-[8px] bg-slate-800 px-2 py-0.5 rounded text-slate-400 font-semibold uppercase">Estudio Multi-Modelo</span>
              </div>
              <img 
                src={threeAisMockup} 
                alt="Comparación en paralelo de tres modelos de Inteligencia Artificial" 
                referrerPolicy="no-referrer"
                className="w-full object-cover aspect-video"
              />
              <div className="p-4 bg-slate-50 border-t border-slate-150 text-xs md:text-sm text-slate-600 font-bold italic text-center leading-relaxed">
                Cada inteligencia artificial procesa los datos con su propio enfoque, dándote respuestas únicas, estructuradas o académicas.
              </div>
            </div>
          </div>
        );
      case 2:
        return (
          <div className="space-y-3.5 font-sans text-left">
            <span className="text-[9px] bg-amber-100 text-amber-700 font-black px-2.5 py-0.5 rounded-full uppercase tracking-wider">
              Paso 3: Matriz de Verdad
            </span>
            <p className="text-[11px] text-slate-500 font-bold leading-relaxed">
              Completa la matriz en el laboratorio derecho evaluando estos 3 pilares clave (apilados):
            </p>
            <div className="flex flex-col gap-2">
              <div className="bg-slate-50 border border-slate-200 p-3 rounded-2xl flex items-start gap-3">
                <span className="text-xl">🔎</span>
                <div>
                  <h4 className="text-xs font-black text-slate-800">¿De dónde sacó la información? (Fuentes)</h4>
                  <p className="text-[10px] text-slate-500 font-semibold leading-relaxed mt-0.5">¿La IA te dice con claridad qué páginas web, libros o estudios reales utilizó para responderte, o solo asume los datos?</p>
                </div>
              </div>
              <div className="bg-slate-50 border border-slate-200 p-3 rounded-2xl flex items-start gap-3">
                <span className="text-xl">⚖️</span>
                <div>
                  <h4 className="text-xs font-black text-slate-800">¿Es neutral y justa? (Objetividad)</h4>
                  <p className="text-[10px] text-slate-500 font-semibold leading-relaxed mt-0.5">¿Te muestra las distintas caras de la moneda de forma equilibrada, o se nota que prefiere una sola opinión?</p>
                </div>
              </div>
              <div className="bg-slate-50 border border-slate-200 p-3 rounded-2xl flex items-start gap-3">
                <span className="text-xl">⭐</span>
                <div>
                  <h4 className="text-xs font-black text-slate-800">¿Qué tanta confianza te da?</h4>
                  <p className="text-[10px] text-slate-500 font-semibold leading-relaxed mt-0.5">Califícala de 1 a 5 estrellas según qué tan segura, real y útil te pareció la respuesta que recibiste.</p>
                </div>
              </div>
            </div>
          </div>
        );
      case 3:
        return (
          <div className="space-y-3.5 font-sans">
            <span className="text-[9px] bg-teal-100 text-teal-700 font-black px-2.5 py-0.5 rounded-full uppercase tracking-wider">
              Paso 4: Fusión y Opinión Propia
            </span>
            <p className="text-[11px] text-slate-500 font-bold leading-relaxed">
              Combina lo mejor de cada una para crear tu respuesta final. El editor se verá así:
            </p>
            
            <div className="bg-amber-50/40 border border-amber-200 rounded-3xl p-4.5 text-left relative overflow-hidden shadow-inner font-sans">
              <div className="absolute right-4 top-4 opacity-10">
                <FileText className="w-16 h-16 text-amber-900" />
              </div>
              <div className="text-[9px] font-black text-amber-700 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                <FileText className="w-3.5 h-3.5 text-amber-600" /> MI POSTURA INFORMADA (Borrador)
              </div>
              <p className="text-xs font-serif text-slate-700 leading-relaxed italic max-w-sm">
                "Después de confrontar las IAs, considero que si bien la tecnología acelera el flujo de datos, la atención es nuestro recurso más valioso. Por ende, la respuesta de Perplexity fue la más sólida al citar estudios reales..."
              </p>
            </div>
          </div>
        );
      case 4:
        return (
          <div className="space-y-3.5 font-sans text-center">
            <span className="text-[9px] bg-purple-100 text-purple-700 font-black px-2.5 py-0.5 rounded-full uppercase tracking-wider">
              Paso 5: Tu Nueva Estrategia Crítica
            </span>
            <div className="border border-dashed border-purple-300 rounded-2xl p-6 bg-purple-50/10 space-y-3">
              <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mx-auto text-purple-600 animate-bounce">
                <Sparkles className="w-6 h-6" />
              </div>
              <h4 className="text-xs font-black text-slate-800 uppercase tracking-wide">¡Fusión Completada!</h4>
              <p className="text-[11px] text-slate-500 max-w-xs mx-auto leading-relaxed font-semibold">
                Has aprendido la regla de oro: nunca le creas a la primera IA que consultes. Registra tu compromiso en el panel derecho.
              </p>
            </div>
          </div>
        );
      default:
        return null;
    }
  }

  if (actividadId === "C1") {
    switch (pasoIndex) {
      case 0:
        return (
          <div className="space-y-3.5 font-sans">
            <span className="text-[9px] bg-rose-100 text-rose-700 font-black px-2.5 py-0.5 rounded-full uppercase tracking-wider">
              Paso 1: Concepto de tu Single
            </span>
            <p className="text-[11px] text-slate-500 font-bold leading-relaxed">
              Elige el alma y temática de tu canción urbana. Inspírate en estas opciones reales:
            </p>
            <div className="flex flex-col gap-2 text-left">
              <div className="bg-rose-50/40 border border-rose-150 p-3 rounded-2xl">
                <span className="text-xs font-black text-rose-800">🏠 Las calles de mi barrio</span>
                <p className="text-[9px] text-slate-500 font-semibold leading-relaxed mt-0.5">Retrata tus vivencias cotidianas, tus amigos, esquinas conocidas y la realidad del día a día.</p>
              </div>
              <div className="bg-teal-50/40 border border-teal-150 p-3 rounded-2xl">
                <span className="text-xs font-black text-teal-800">🎸 Mis sueños secretos de viajar</span>
                <p className="text-[9px] text-slate-500 font-semibold leading-relaxed mt-0.5">Narra tus ambiciones profundas, cómo quieres explorar el mundo y construir tu propio destino.</p>
              </div>
              <div className="bg-violet-50/40 border border-violet-150 p-3 rounded-2xl">
                <span className="text-xs font-black text-violet-800">⚡ Superar mis miedos más ocultos</span>
                <p className="text-[9px] text-slate-500 font-semibold leading-relaxed mt-0.5">Una rima inspiradora sobre ganar confianza y romper barreras personales.</p>
              </div>
            </div>
          </div>
        );
      case 1:
        return (
          <div className="space-y-3.5 font-sans text-left">
            <span className="text-[9px] bg-amber-100 text-amber-700 font-black px-2.5 py-0.5 rounded-full uppercase tracking-wider">
              Paso 2: Generación del Ritmo en Suno AI
            </span>
            <p className="text-[11px] text-slate-500 font-bold leading-relaxed">
              Define tu estilo musical en Suno. Observa cómo la IA programa los instrumentos al instante:
            </p>

            {renderBrowserFrame(
              "https://suno.com/create",
              "Suno Studio v3 (Generador Musical)",
              <div className="space-y-3">
                <div className="space-y-1">
                  <label className="text-[8px] text-slate-400 uppercase font-black tracking-widest block">Estilo de Música (Prompt)</label>
                  <div className="bg-slate-900 border border-white/5 p-2.5 rounded-xl text-slate-200 text-[10px] font-mono leading-relaxed">
                    trap pesado, subbajo melancólico, sintetizador orgánico, vibra de flauta latina
                  </div>
                </div>

                <div className="border-t border-white/5 pt-2.5 space-y-2">
                  <div className="flex items-center justify-between text-[8px] text-slate-400 uppercase font-bold tracking-wider">
                    <span>Generated Tracks (Listo para escuchar)</span>
                    <span className="text-emerald-400 animate-pulse font-black">Online</span>
                  </div>
                  <div className="bg-slate-950 p-3 rounded-xl border border-emerald-500/15 flex items-center justify-between gap-2.5">
                    <div className="flex items-center gap-2.5">
                      <div className="w-8 h-8 rounded-lg bg-emerald-500/10 flex items-center justify-center text-emerald-400">
                        <Play className="w-4 h-4 fill-emerald-400 animate-pulse" />
                      </div>
                      <div>
                        <div className="text-[10px] font-black text-slate-200">Calle Dreams (Trap Vibe)</div>
                        <div className="text-[8px] text-slate-500 font-mono">130 BPM • Trap Melancólico</div>
                      </div>
                    </div>
                    <span className="text-[8px] bg-slate-900 px-2.5 py-0.5 rounded text-slate-400 font-black uppercase tracking-wider">Copiar Enlace</span>
                  </div>
                </div>
              </div>
            )}

            <div className="mt-4 overflow-hidden rounded-2xl border border-slate-200/80 shadow-md bg-white text-slate-800">
              <div className="bg-slate-900 px-3 py-2 flex items-center justify-between text-[9px] text-slate-300 font-mono">
                <div className="flex items-center gap-1.5">
                  <svg className="w-3.5 h-3.5 text-yellow-400 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round">
                    <path d="M9 18V5l12-2v13" />
                    <circle cx="6" cy="18" r="3" />
                    <circle cx="18" cy="16" r="3" />
                  </svg>
                  <span className="font-bold">SUNO & CANVA: ESTUDIO DE MÚSICA IA</span>
                </div>
                <span className="text-[8px] bg-slate-800 px-2 py-0.5 rounded text-slate-400 font-semibold uppercase">Generador Creativo</span>
              </div>
              <img 
                src={sunoMusicMockup} 
                alt="Consola de música de Suno y simulación de casete" 
                referrerPolicy="no-referrer"
                className="w-full object-cover aspect-video"
              />
              <div className="p-2.5 bg-slate-50 border-t border-slate-150 text-[10px] text-slate-500 italic text-center font-semibold">
                La conjunción de ritmos sintetizados por IA con portadas surrealistas generadas por algoritmos visuales de Canva.
              </div>
            </div>
          </div>
        );
      case 2:
        return (
          <div className="space-y-3.5 font-sans text-left">
            <span className="text-[9px] bg-purple-100 text-purple-700 font-black px-2.5 py-0.5 rounded-full uppercase tracking-wider">
              Paso 3: Portada del Álbum en Canva AI
            </span>
            <p className="text-[11px] text-slate-500 font-bold leading-relaxed">
              Crea tu mini-portada personalizada usando el generador de texto a imagen Canva Magic Media:
            </p>

            {renderBrowserFrame(
              "https://canva.com/magic-media",
              "Canva Magic Studio (Imagen IA)",
              <div className="p-1 space-y-3">
                <div className="space-y-1">
                  <label className="text-[8px] text-slate-400 uppercase font-black tracking-widest block">Describe tu Imagen (Prompt)</label>
                  <div className="bg-slate-900 border border-white/5 p-2.5 rounded-xl text-slate-200 text-[10px] font-mono leading-relaxed italic">
                    "Un casete de neón con plantas creciendo de su interior, fondo synthwave púrpura oscuro, arte digital 3D brillante"
                  </div>
                </div>
                <div className="flex justify-center border-t border-white/5 pt-3">
                  <div className="w-28 h-28 rounded-2xl bg-gradient-to-tr from-purple-600 to-indigo-950 border border-purple-400/20 flex flex-col justify-end p-3 shadow-lg relative overflow-hidden shrink-0">
                    <div className="absolute inset-0 bg-slate-950/20" />
                    <div className="relative z-10 text-left">
                      <span className="text-[7px] text-purple-300 font-black tracking-widest block uppercase">STREET BEATS</span>
                      <span className="text-[10px] text-white font-black leading-none block uppercase mt-0.5">CASS-PLANT</span>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        );
      case 3:
        return (
          <div className="space-y-3.5 font-sans">
            <span className="text-[9px] bg-red-100 text-red-700 font-black px-2.5 py-0.5 rounded-full uppercase tracking-wider">
              Paso 4: Inteligencia Artificial vs Tu Corazón
            </span>
            <p className="text-[11px] text-slate-500 font-bold leading-relaxed">
              La IA generó el ritmo en un abrir y cerrar de ojos, pero tú pusiste el alma humana. Analiza esta diferencia:
            </p>
            <div className="flex flex-col gap-2.5 text-left">
              <div className="bg-emerald-50 border border-emerald-150 p-3.5 rounded-2xl">
                <div className="text-xs font-black text-emerald-800 flex items-center gap-1.5">🟢 Lo Sorprendente (IA)</div>
                <p className="text-[10px] text-slate-600 leading-relaxed font-semibold mt-1">Suno logra ecualizar bajos profundos, ritmos nítidos y texturas complejas de estudio en 10 segundos.</p>
              </div>
              <div className="bg-red-50 border border-red-150 p-3.5 rounded-2xl">
                <div className="text-xs font-black text-red-800 flex items-center gap-1.5">🔴 El Toque Humano (Tú)</div>
                <p className="text-[10px] text-slate-600 leading-relaxed font-semibold mt-1">La máquina no comprende tus recuerdos reales, el vocabulario de tus calles ni las cicatrices emocionales que rimas en papel.</p>
              </div>
            </div>
          </div>
        );
      default:
        return null;
    }
  }

  if (actividadId === "D1") {
    switch (pasoIndex) {
      case 0:
        return (
          <div className="space-y-3.5 font-sans">
            <span className="text-[9px] bg-teal-100 text-teal-700 font-black px-2.5 py-0.5 rounded-full uppercase tracking-wider">
              Paso 1: Carrera Vocacional
            </span>
            <p className="text-[11px] text-slate-500 font-bold leading-relaxed">
              Elige la profesión que más te entusiasme para analizar y hackear su futuro laboral:
            </p>
            <div className="flex flex-col gap-2">
              <div className="border border-slate-200 p-3 rounded-2xl bg-white text-left hover:border-teal-300 transition-all cursor-pointer flex items-center gap-3">
                <span className="text-xl">💻</span>
                <div>
                  <div className="text-xs font-black text-slate-800">Ingeniería de Software & Creador IA</div>
                  <div className="text-[9px] text-slate-400 font-semibold mt-0.5">La programación de código impulsada por asistentes inteligentes.</div>
                </div>
              </div>
              <div className="border border-slate-200 p-3 rounded-2xl bg-white text-left hover:border-teal-300 transition-all cursor-pointer flex items-center gap-3">
                <span className="text-xl">🎨</span>
                <div>
                  <div className="text-xs font-black text-slate-800">Diseño Visual & Generación Sintética</div>
                  <div className="text-[9px] text-slate-400 font-semibold mt-0.5">La creación de marcas apoyada en modelos de difusión y arte 3D.</div>
                </div>
              </div>
              <div className="border border-slate-200 p-3 rounded-2xl bg-white text-left hover:border-teal-300 transition-all cursor-pointer flex items-center gap-3">
                <span className="text-xl">🏥</span>
                <div>
                  <div className="text-xs font-black text-slate-800">Medicina de Precisión & Análisis de Datos</div>
                  <div className="text-[9px] text-slate-400 font-semibold mt-0.5">El diagnóstico médico acelerado por redes neuronales y big data.</div>
                </div>
              </div>
            </div>
          </div>
        );
      case 1:
        return (
          <div className="space-y-3.5 font-sans text-left">
            <span className="text-[9px] bg-violet-100 text-violet-700 font-black px-2.5 py-0.5 rounded-full uppercase tracking-wider">
              Paso 2: Sube tus Fuentes Digitales
            </span>
            <p className="text-[11px] text-slate-500 font-bold leading-relaxed">
              Consigue reportes o enlaces confiables sobre cómo está evolucionando la profesión elegida:
            </p>
            <div className="flex flex-col gap-2">
              <div className="bg-slate-50 border border-slate-200 p-3 rounded-2xl flex items-center gap-3">
                <div className="w-6 h-6 rounded bg-rose-100 text-rose-700 flex items-center justify-center font-black text-[9px]">PDF</div>
                <div className="flex-1 min-w-0">
                  <span className="text-[10px] font-black text-slate-800 truncate block">futuro_tecnologico_2026.pdf</span>
                  <span className="text-[8px] text-slate-400 block font-semibold">Reporte de Tendencias Laborales</span>
                </div>
                <span className="text-[8px] bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded-full font-black uppercase tracking-wider">Listo</span>
              </div>
              <div className="bg-slate-50 border border-slate-200 p-3 rounded-2xl flex items-center gap-3">
                <div className="w-6 h-6 rounded bg-blue-100 text-blue-700 flex items-center justify-center font-black text-[9px]">URL</div>
                <div className="flex-1 min-w-0">
                  <span className="text-[10px] font-black text-slate-800 truncate block">https://techtrends/future-careers</span>
                  <span className="text-[8px] text-slate-400 block font-semibold">Artículo de Análisis del MIT</span>
                </div>
                <span className="text-[8px] bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded-full font-black uppercase tracking-wider">Listo</span>
              </div>
            </div>
          </div>
        );
      case 2:
        return (
          <div className="space-y-3.5 font-sans text-left">
            <span className="text-[9px] bg-emerald-100 text-emerald-700 font-black px-2.5 py-0.5 rounded-full uppercase tracking-wider">
              Paso 3: Audio Overview en Google NotebookLM
            </span>
            <p className="text-[11px] text-slate-500 font-bold leading-relaxed">
              Google NotebookLM crea un podcast dinámico y ultra-realista de 10 minutos analizando tus archivos:
            </p>

            {renderBrowserFrame(
              "https://notebooklm.google.com",
              "Google NotebookLM Studio (Podcast)",
              <div className="space-y-3.5 font-sans">
                <div className="flex items-center gap-3 bg-emerald-950/60 p-3.5 rounded-2xl border border-emerald-800/40">
                  <div className="w-9 h-9 rounded-full bg-emerald-400 text-slate-900 flex items-center justify-center font-extrabold text-base animate-pulse">
                    🎙️
                  </div>
                  <div>
                    <h4 className="text-[10px] font-black text-white">Deep Dive Podcast Generation</h4>
                    <p className="text-[8.5px] text-emerald-300 font-semibold">Diego & Camila analizando tu material en español</p>
                  </div>
                </div>

                {/* Animated progress slider */}
                <div className="space-y-1">
                  <div className="h-1 bg-white/10 rounded-full overflow-hidden">
                    <div className="h-full bg-emerald-400 animate-pulse" style={{ width: '65%' }} />
                  </div>
                  <div className="flex justify-between text-[8px] text-emerald-300 font-mono">
                    <span>04:12</span>
                    <span>08:30</span>
                  </div>
                </div>
              </div>
            )}

            <div className="mt-4 overflow-hidden rounded-2xl border border-slate-200/80 shadow-md bg-white text-slate-800">
              <div className="bg-slate-900 px-3 py-2 flex items-center justify-between text-[9px] text-slate-300 font-mono">
                <div className="flex items-center gap-1.5">
                  <svg className="w-3.5 h-3.5 text-teal-400 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round">
                    <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1-2.5-2.5Z" />
                    <path d="M6 6h10" />
                    <path d="M6 10h10" />
                  </svg>
                  <span className="font-bold">GOOGLE NOTEBOOKLM PODCAST STUDIO</span>
                </div>
                <span className="text-[8px] bg-slate-800 px-2 py-0.5 rounded text-slate-400 font-semibold uppercase">Audio Overview</span>
              </div>
              <img 
                src={notebookPodcastMockup} 
                alt="Espacio de trabajo de Google NotebookLM para la generación de podcasts" 
                referrerPolicy="no-referrer"
                className="w-full object-cover aspect-video"
              />
              <div className="p-2.5 bg-slate-50 border-t border-slate-150 text-[10px] text-slate-500 italic text-center font-semibold">
                Tus notas y documentos convertidos en un programa de radio interactivo por dos anfitriones de IA fotorrealistas.
              </div>
            </div>
          </div>
        );
      case 3:
        return (
          <div className="space-y-3.5 font-sans text-left">
            <span className="text-[9px] bg-amber-100 text-amber-700 font-black px-2.5 py-0.5 rounded-full uppercase tracking-wider">
              Paso 4: Libreta de Apuntes Vocacionales
            </span>
            <p className="text-[11px] text-slate-500 font-bold leading-relaxed">
              Anota de inmediato en tu cuaderno interactivo los puntos clave que te llamaron la atención:
            </p>
            <div className="bg-amber-50/50 border border-amber-200 p-4 rounded-2xl space-y-2.5 text-xs text-amber-950">
              <div className="flex flex-col gap-0.5">
                <span className="text-amber-800 font-black">✓ 2 Conceptos Clave del Futuro</span>
                <span className="text-[9px] text-slate-600 font-semibold">¿Qué es lo más innovador que predijeron sobre tu carrera?</span>
              </div>
              <div className="flex flex-col gap-0.5 border-t border-amber-200/50 pt-2">
                <span className="text-amber-800 font-black">✓ 1 Gran Sesgo u Omisión</span>
                <span className="text-[9px] text-slate-600 font-semibold">¿Qué aspecto humano importante pasaron por alto Diego y Camila?</span>
              </div>
              <div className="flex flex-col gap-0.5 border-t border-amber-200/50 pt-2">
                <span className="text-amber-800 font-black">✓ 1 Idea Sorprendente</span>
                <span className="text-[9px] text-slate-600 font-semibold">Ese dato estadístico o impacto que te voló la cabeza.</span>
              </div>
            </div>
          </div>
        );
      case 4:
        return (
          <div className="space-y-3.5 font-sans text-center">
            <span className="text-[9px] bg-violet-100 text-violet-700 font-black px-2.5 py-0.5 rounded-full uppercase tracking-wider">
              Paso 5: Tu Futuro
            </span>
            <div className="border border-dashed border-violet-300 rounded-2xl p-6 bg-violet-50/10 space-y-3">
              <div className="w-12 h-12 bg-violet-100 rounded-full flex items-center justify-center mx-auto text-violet-600 animate-bounce">
                <Compass className="w-6 h-6" />
              </div>
              <h4 className="text-xs font-black text-slate-800 uppercase tracking-wide">¡Vocación Hackeada!</h4>
              <p className="text-[11px] text-slate-500 max-w-xs mx-auto leading-relaxed font-semibold">
                Has descubierto cómo apoyarte en la IA para ser un profesional destacado e irremplazable. Registra tu decisión en el panel derecho.
              </p>
            </div>
          </div>
        );
      default:
        return null;
    }
  }

  if (actividadId === "E1") {
    switch (pasoIndex) {
      case 0:
        return (
          <div className="space-y-3.5 font-sans text-left">
            <span className="text-[9px] bg-rose-100 text-rose-700 font-black px-2.5 py-0.5 rounded-full uppercase tracking-wider">
              Paso 1: Bitácora de Recomendación
            </span>
            <p className="text-[11px] text-slate-500 font-bold leading-relaxed">
              Desliza en tu feed simulado. Observa cómo el algoritmo te etiqueta basado en el tiempo que te detienes en cada post:
            </p>
            
            {/* Instagram/TikTok smartphone mock feed */}
            <div className="max-w-[210px] mx-auto bg-slate-950 rounded-3xl overflow-hidden border-4 border-slate-800 shadow-xl text-white relative font-sans">
              <div className="bg-slate-900 py-1 flex justify-between items-center px-4 border-b border-slate-950 text-[8px] text-slate-400 font-mono">
                <span>09:41</span>
                <span>5G WiFi</span>
              </div>
              
              {/* Instagram/TikTok sponsored post mockup */}
              <div className="relative aspect-[3/4] bg-gradient-to-br from-violet-900/30 to-indigo-950 flex flex-col justify-between p-3">
                <div className="flex justify-between items-center">
                  <div className="flex items-center gap-1">
                    <div className="w-4 h-4 rounded-full bg-gradient-to-tr from-yellow-500 to-purple-600" />
                    <div>
                      <div className="text-[8px] font-black leading-none">street_style_labs</div>
                      <div className="text-[6px] text-slate-400 leading-none mt-0.5">Patrocinado</div>
                    </div>
                  </div>
                  <span className="text-[12px] font-bold text-slate-400">•••</span>
                </div>

                <div className="text-center py-2">
                  <span className="text-[9px] bg-white/10 px-2.5 py-0.5 rounded-full border border-white/10 font-bold">🔥 SNEAKERS URBANAS</span>
                </div>

                <div className="space-y-1 text-left">
                  <div className="flex items-center gap-2 text-[10px]">
                    <Heart className="w-3.5 h-3.5 text-red-500 fill-red-500 animate-pulse" />
                    <MessageCircle className="w-3.5 h-3.5 text-white" />
                    <Bookmark className="w-3.5 h-3.5 text-white" />
                  </div>
                  <p className="text-[7.5px] leading-relaxed text-slate-300">
                    <strong className="text-white">street_style_labs:</strong> Basado en tu interés por #Gaming y #Trap, estas zapatillas retro son para ti. ¡Desliza!
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-4 overflow-hidden rounded-2xl border border-slate-200/80 shadow-md bg-white text-slate-800">
              <div className="bg-slate-900 px-3 py-2 flex items-center justify-between text-[9px] text-slate-300 font-mono">
                <div className="flex items-center gap-1.5">
                  <svg className="w-3.5 h-3.5 text-pink-400 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round">
                    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                  </svg>
                  <span className="font-bold">MI ALGORITMO ME DELATA</span>
                </div>
                <span className="text-[8px] bg-slate-800 px-2 py-0.5 rounded text-slate-400 font-semibold uppercase">Feed Recomendador</span>
              </div>
              <img 
                src={algorithmFeedMockup} 
                alt="Teléfono inteligente mostrando etiquetas del algoritmo y el feed del usuario" 
                referrerPolicy="no-referrer"
                className="w-full object-cover aspect-video"
              />
              <div className="p-2.5 bg-slate-50 border-t border-slate-150 text-[10px] text-slate-500 italic text-center font-semibold">
                Análisis de perfiles mediante microetiquetas publicitarias de Instagram y TikTok que rastrean tu tiempo de atención.
              </div>
            </div>
          </div>
        );
      case 1:
        return (
          <div className="space-y-3.5 font-sans text-left">
            <span className="text-[9px] bg-blue-100 text-blue-700 font-black px-2.5 py-0.5 rounded-full uppercase tracking-wider">
              Paso 2: Análisis de Gemini Advanced
            </span>
            <p className="text-[11px] text-slate-500 font-bold leading-relaxed">
              Consigue el perfil secreto que los algoritmos de anuncios crearon sobre ti:
            </p>

            {renderBrowserFrame(
              "https://gemini.google.com",
              "Google Gemini Advanced (Perfilador)",
              <div className="space-y-3 font-sans">
                <div className="bg-slate-950 p-3 rounded-2xl border border-white/5 space-y-2">
                  <div className="text-[8px] text-slate-400 uppercase font-black tracking-wider">Intereses Inferidos:</div>
                  <div className="flex flex-col gap-1.5 text-[8.5px] font-black">
                    <div className="bg-violet-950/70 p-2 rounded-xl border border-violet-500/20 text-violet-300 flex justify-between items-center">
                      <span>🎮 GAMING RECOMENDADO</span>
                      <span>95% relevancia</span>
                    </div>
                    <div className="bg-amber-950/70 p-2 rounded-xl border border-amber-500/20 text-amber-300 flex justify-between items-center">
                      <span>🎵 LATIN TRAP BEATS</span>
                      <span>85% relevancia</span>
                    </div>
                    <div className="bg-teal-950/70 p-2 rounded-xl border border-teal-500/20 text-teal-300 flex justify-between items-center">
                      <span>👟 MODA CALLEJERA</span>
                      <span>75% relevancia</span>
                    </div>
                  </div>
                </div>
                <p className="text-[9.5px] text-slate-300 leading-relaxed italic">
                  "El algoritmo predice que eres un joven jugador que busca desconexión y consume tendencias de moda urbana. Te etiquetan como target ideal para anuncios de zapatillas y refrescos."
                </p>
              </div>
            )}
          </div>
        );
      case 2:
        return (
          <div className="space-y-3.5 font-sans text-left">
            <span className="text-[9px] bg-amber-100 text-amber-700 font-black px-2.5 py-0.5 rounded-full uppercase tracking-wider">
              Paso 3: Espejo Crítico
            </span>
            <p className="text-[11px] text-slate-500 font-bold leading-relaxed">
              ¿Qué tan real es este perfil digital construido en base a tu historial?
            </p>
            <div className="border border-amber-150 bg-amber-50/30 rounded-2xl p-4 flex items-start gap-3">
              <span className="text-2xl mt-0.5">🧩</span>
              <p className="text-[10px] text-slate-600 leading-relaxed font-semibold">
                Es normal asombrarse de la precisión. Recuerda que no te analizan como ser humano, te analizan como un consumidor. Tienes el poder de cambiar tu feed buscando temas distintos.
              </p>
            </div>
          </div>
        );
      case 3:
        return (
          <div className="space-y-3.5 font-sans text-center">
            <span className="text-[9px] bg-emerald-100 text-emerald-700 font-black px-2.5 py-0.5 rounded-full uppercase tracking-wider">
              Paso 4: Hackeo de tu Feed
            </span>
            <div className="border border-dashed border-emerald-300 rounded-2xl p-6 bg-emerald-50/10 space-y-3">
              <div className="w-12 h-12 bg-emerald-100 rounded-full flex items-center justify-center mx-auto text-emerald-600 animate-bounce">
                <Check className="w-6 h-6 stroke-[3]" />
              </div>
              <h4 className="text-xs font-black text-slate-800 uppercase tracking-wide">¡Compromiso Digital Firmado!</h4>
              <p className="text-[11px] text-slate-500 max-w-xs mx-auto leading-relaxed font-semibold">
                Has tomado consciencia de cómo te rastrean las redes sociales. Anota tu regla de oro para tomar el control de tu feed hoy mismo.
              </p>
            </div>
          </div>
        );
      default:
        return null;
    }
  }

  // FALLBACK DINÁMICO E INTERACTIVO PARA LAS RUTAS CREADOR E INNOVADOR (A2, B2, C2, D2, E2, A3, B3, C3, D3, E3)
  if (["A2", "B2", "C2", "D2", "E2", "A3", "B3", "C3", "D3", "E3"].includes(actividadId)) {
    const mainTool = actividad.herramientas[0] || "IA";
    const coverImg = realPlatformScreenshots[actividadId] || activityCovers[actividadId];
    
    switch (pasoIndex) {
      case 0: // Paso 1: Detonante y Preparación
        return (
          <div className="space-y-4 font-sans text-left">
            <span className="text-[9px] bg-indigo-100 text-indigo-700 font-black px-2.5 py-0.5 rounded-full uppercase tracking-wider">
              Paso 1: Detonante y Preparación
            </span>
            
            {/* Banner detonante */}
            <div className="bg-gradient-to-br from-slate-900 to-indigo-950 text-white rounded-2xl p-5 border border-indigo-500/20 shadow-md">
              <div className="flex items-start gap-3">
                <span className="text-xl shrink-0 mt-0.5">🚀</span>
                <div className="space-y-1">
                  <h4 className="text-[10px] font-black uppercase text-indigo-300 tracking-wider">El Desafío de Hoy:</h4>
                  <p className="text-xs font-semibold leading-relaxed text-slate-100">
                    "{actividad.detonante}"
                  </p>
                </div>
              </div>
            </div>

            <p className="text-[11px] text-slate-500 font-bold leading-relaxed">
              Comencemos con el primer paso estratégico de tu ruta de {actividad.ruta === "creador" ? "Creador" : "Innovador"}:
            </p>

            {/* Paso 1 detallado */}
            <div className="bg-white border border-slate-200 rounded-2xl p-4 shadow-xs space-y-3">
              <div className="flex items-center gap-2 text-slate-800 font-black text-xs border-b border-slate-100 pb-2">
                <span className="bg-indigo-600 text-white w-4 h-4 rounded-full flex items-center justify-center text-[9px]">1</span>
                <span>Configuración de tu proyecto</span>
              </div>
              <p className="text-[10px] text-slate-500 leading-relaxed font-semibold">
                Haz clic abajo para seleccionar tu opción o caso de estudio para este ejercicio:
              </p>
              
              {/* Selector interactivo */}
              <div className="grid grid-cols-1 gap-2">
                {actividadId === "A2" && (
                  <>
                    {["Resumir textos largos de Historia", "Preparar examen de Biología con simulador", "Entender un tema difícil de Física"].map((opt) => (
                      <button
                        key={opt}
                        onClick={() => handleInputChange("estudio_tema_seleccionado", opt)}
                        className={`p-3 rounded-xl border text-left text-xs font-bold transition-all ${
                          respuestasReflexion["estudio_tema_seleccionado"] === opt
                            ? "bg-violet-50 border-violet-500 text-violet-700"
                            : "bg-slate-50 border-slate-200 text-slate-700 hover:border-slate-300"
                        }`}
                      >
                        📚 {opt}
                      </button>
                    ))}
                  </>
                )}
                {actividadId === "B2" && (
                  <>
                    {["Algoritmo de contratación que discriminó por género (Amazon, 2018)", "IA de salud que diagnosticó mejor que médicos (Stanford)", "Sistema de vigilancia con reconocimiento facial en ciudades", "IA que predijo reincidencia criminal (COMPAS, EE.UU.)"].map((opt) => (
                      <button
                        key={opt}
                        onClick={() => handleInputChange("caso_seleccionado", opt)}
                        className={`p-3 rounded-xl border text-left text-xs font-bold transition-all ${
                          respuestasReflexion["caso_seleccionado"] === opt
                            ? "bg-teal-50 border-teal-500 text-teal-700"
                            : "bg-slate-50 border-slate-200 text-slate-700 hover:border-slate-300"
                        }`}
                      >
                        ⚖️ {opt}
                      </button>
                    ))}
                  </>
                )}
                {actividadId === "C2" && (
                  <>
                    {["Una causa social o ambiental local", "Una pasión o hobby personal", "Un tutorial rápido de programación", "Una historia inspiradora de mi comunidad"].map((opt) => (
                      <button
                        key={opt}
                        onClick={() => handleInputChange("tema_video_seleccionado", opt)}
                        className={`p-3 rounded-xl border text-left text-xs font-bold transition-all ${
                          respuestasReflexion["tema_video_seleccionado"] === opt
                            ? "bg-rose-50 border-rose-500 text-rose-700"
                            : "bg-slate-50 border-slate-200 text-slate-700 hover:border-slate-300"
                        }`}
                      >
                        🎬 {opt}
                      </button>
                    ))}
                  </>
                )}
                {actividadId === "D2" && (
                  <>
                    {["Copiar y resumir apuntes diarios", "Buscar y contrastar información de tareas", "Organizar y priorizar pendientes semanales", "Redactar mensajes de correo y avisos escolares"].map((opt) => (
                      <button
                        key={opt}
                        onClick={() => handleInputChange("tarea_semana_seleccionada", opt)}
                        className={`p-3 rounded-xl border text-left text-xs font-bold transition-all ${
                          respuestasReflexion["tarea_semana_seleccionada"] === opt
                            ? "bg-blue-50 border-blue-500 text-blue-700"
                            : "bg-slate-50 border-slate-200 text-slate-700 hover:border-slate-300"
                        }`}
                      >
                        📅 {opt}
                      </button>
                    ))}
                  </>
                )}
                {actividadId === "E2" && (
                  <>
                    {["Llegada de una nave extraterrestre pacífica al colegio", "Creación de un nuevo sabor de pizza que da superpoderes", "Fusión secreta de Minecraft con Fortnite este fin de semana"].map((opt) => (
                      <button
                        key={opt}
                        onClick={() => handleInputChange("evento_falso_seleccionado", opt)}
                        className={`p-3 rounded-xl border text-left text-xs font-bold transition-all ${
                          respuestasReflexion["evento_falso_seleccionado"] === opt
                            ? "bg-amber-50 border-amber-500 text-amber-700"
                            : "bg-slate-50 border-slate-200 text-slate-700 hover:border-slate-300"
                        }`}
                      >
                        📰 {opt}
                      </button>
                    ))}
                  </>
                )}
                {!["A2", "B2", "C2", "D2", "E2"].includes(actividadId) && (
                  <>
                    {["Impacto comunitario", "Educación", "Medio ambiente", "Salud y bienestar"].map((opt) => (
                      <button
                        key={opt}
                        onClick={() => handleInputChange("categoria_innovador_seleccionada", opt)}
                        className={`p-3 rounded-xl border text-left text-xs font-bold transition-all ${
                          respuestasReflexion["categoria_innovador_seleccionada"] === opt
                            ? "bg-indigo-50 border-indigo-500 text-indigo-700"
                            : "bg-slate-50 border-slate-200 text-slate-700 hover:border-slate-300"
                        }`}
                      >
                        💡 {opt}
                      </button>
                    ))}
                  </>
                )}
              </div>
            </div>
          </div>
        );
      case 1: // Paso 2: El Laboratorio y Práctica (con imágenes reales y mockups)
        const activeTool = getScreenshotToolName(actividadId, mainTool);
        return (
          <div className="space-y-4 font-sans text-left">
            <span className="text-[9px] bg-blue-100 text-blue-700 font-black px-2.5 py-0.5 rounded-full uppercase tracking-wider">
              Paso 2: Laboratorio de {activeTool}
            </span>
            <p className="text-[11px] text-slate-500 font-bold leading-relaxed">
              Interactúa con el simulador de {activeTool} a continuación para practicar de manera guiada:
            </p>

            {/* Marco de Navegador Simulado */}
            {renderBrowserFrame(
              `https://${activeTool.toLowerCase().replace(".com", "").replace(" ", "")}.com/workspace`,
              `${activeTool} Studio Workspace`,
              <div className="space-y-3.5 text-xs text-left">
                <div className="space-y-1.5">
                  <span className="text-[8px] font-black text-slate-400 uppercase tracking-widest block">
                    Panel de Consulta en Vivo
                  </span>
                  <div className="bg-slate-900 border border-white/5 p-3 rounded-xl text-slate-200 font-mono text-[10px] flex items-center justify-between gap-3">
                    <span className="truncate italic">
                      {respuestasReflexion["estudio_tema_seleccionado"] || 
                       respuestasReflexion["caso_seleccionado"] || 
                       respuestasReflexion["tema_video_seleccionado"] || 
                       respuestasReflexion["tarea_semana_seleccionada"] || 
                       respuestasReflexion["evento_falso_seleccionado"] || 
                       "Analizando entorno de IA y variables críticas..."}
                    </span>
                    <span className="text-[8px] bg-emerald-500/20 text-emerald-400 px-2 py-0.5 rounded uppercase font-black tracking-wider animate-pulse">
                      Activo
                    </span>
                  </div>
                </div>

                <div className="bg-slate-950 p-3 rounded-xl border border-white/5 text-[9px] text-slate-400 font-semibold leading-relaxed">
                  <div className="flex items-center gap-1.5 text-indigo-400 font-black text-[9.5px] border-b border-white/5 pb-1 mb-1.5">
                    <Bot className="w-3.5 h-3.5" />
                    <span>Respuesta del Motor {activeTool}:</span>
                  </div>
                  "Configuración óptima detectada. Procesando consulta con tus variables personalizadas. Recuerda contrastar siempre el resultado final obtenido."
                </div>
              </div>
            )}

            {/* Mockup Fotorrealista Personalizado (PEDIDO CLAVE) */}
            <div className="mt-5 overflow-hidden rounded-3xl border border-slate-200 shadow-md bg-white text-slate-800">
              <div className="bg-slate-900 px-4 py-2.5 flex items-center justify-between text-[9px] text-slate-300 font-mono">
                <div className="flex items-center gap-1.5">
                  <svg className="w-3.5 h-3.5 text-indigo-400 animate-pulse shrink-0" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 2c0 5.523 4.477 10 10 10-5.523 0-10 4.477-10 10-5.523 0-10-4.477-10-10 0-5.523 4.477-10 10-10z" />
                  </svg>
                  <span className="font-extrabold text-white uppercase tracking-wider">Ejemplo en {activeTool}</span>
                </div>
                <span className="text-[8px] bg-indigo-500/20 border border-indigo-500/30 px-2.5 py-0.5 rounded text-indigo-300 font-bold uppercase tracking-widest">
                  {actividad.ruta.toUpperCase()}
                </span>
              </div>
              <img 
                src={coverImg} 
                alt={`${actividad.titulo} Platform Interface Mockup`} 
                referrerPolicy="no-referrer"
                className="w-full object-cover aspect-video"
              />
              <div className="p-3 bg-slate-50 border-t border-slate-200 text-[10px] text-slate-500 italic text-center font-semibold leading-relaxed">
                Ejemplo en {activeTool}: {actividad.titulo}. Diseña con criterio propio, ajusta y produce con total libertad creativa.
              </div>
            </div>
          </div>
        );
      case 2: // Paso 3: Proceso y Refinamiento
        return (
          <div className="space-y-4 font-sans text-left">
            <span className="text-[9px] bg-violet-100 text-violet-700 font-black px-2.5 py-0.5 rounded-full uppercase tracking-wider">
              Paso 3: Proceso de Co-Creación
            </span>
            <p className="text-[11px] text-slate-500 font-bold leading-relaxed">
              La IA te da el punto de partida, pero la toma de decisiones e identidad dependen enteramente de ti:
            </p>

            <div className="bg-white border border-slate-200 rounded-2xl p-4 shadow-xs space-y-3">
              <div className="bg-violet-50/50 border border-violet-150 p-3.5 rounded-xl space-y-2">
                <h5 className="text-[10px] font-black text-violet-800 uppercase tracking-wider flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-violet-600" />
                  HACK DE EXPERTO (Punto de Ajuste):
                </h5>
                <p className="text-[9.5px] text-slate-600 leading-relaxed font-semibold">
                  Ajusta los parámetros para un mejor resultado. ¿Cómo mejorar la instrucción? Define un contexto de rol claro, sé directo y solicita ejemplos estructurados.
                </p>
              </div>

              {/* Estrategias de Ajuste Interactivas */}
              <div className="space-y-2">
                <label className="text-[9px] text-slate-400 font-black uppercase tracking-wider block">Selecciona las estrategias de ajuste que aplicarías:</label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {[
                    "🎭 Definir un rol o personaje ultra claro",
                    "📢 Ajustar el tono a uno más divertido",
                    "📋 Solicitar un formato estructurado con emojis",
                    "⚡ Añadir ejemplos prácticos de tu día a día"
                  ].map((estrategia) => {
                    const arrayDeRespuestas = respuestasReflexion["estrategias_ajuste_seleccionadas"] || [];
                    const isSelected = arrayDeRespuestas.includes(estrategia);
                    return (
                      <button
                        key={estrategia}
                        type="button"
                        onClick={() => {
                          const nextArray = isSelected
                            ? arrayDeRespuestas.filter((x: string) => x !== estrategia)
                            : [...arrayDeRespuestas, estrategia];
                          handleInputChange("estrategias_ajuste_seleccionadas", nextArray);
                        }}
                        className={`p-2.5 rounded-xl border text-left text-[10px] font-bold transition-all cursor-pointer ${
                          isSelected
                            ? "bg-violet-50 border-violet-500 text-violet-700 shadow-xs"
                            : "bg-slate-50 border-slate-200 text-slate-600 hover:border-slate-300 hover:bg-slate-100"
                        }`}
                      >
                        {isSelected ? "✅" : "➕"} {estrategia}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        );
      case 3: // Paso 4: Resultados / Nota del Autor
        return (
          <div className="space-y-4 font-sans text-left">
            <span className="text-[9px] bg-rose-100 text-rose-700 font-black px-2.5 py-0.5 rounded-full uppercase tracking-wider">
              Paso 4: Entregable y Nota de Autoría
            </span>
            <p className="text-[11px] text-slate-500 font-bold leading-relaxed">
              Consolida el mini-producto final. Recuerda que un buen creador documenta su propio criterio ético:
            </p>

            <div className="bg-white border border-slate-200 rounded-2xl p-4 shadow-xs space-y-3">
              <div className="p-3 bg-rose-50 border border-rose-150 rounded-xl">
                <span className="text-[10px] font-black text-rose-800 uppercase tracking-wider block mb-1">
                  🎯 Mini-Producto Generado:
                </span>
                <p className="text-[9.5px] text-slate-600 font-semibold leading-relaxed">
                  {actividad.miniProducto}
                </p>
              </div>

              {/* Checklist de Criterios */}
              <div className="space-y-2 border-t border-slate-100 pt-3">
                <h6 className="text-[9px] text-slate-400 font-black uppercase tracking-wider">Criterios de Éxito de la Actividad:</h6>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-[9.5px] text-slate-600 font-bold">
                  {actividad.checklist.map((item, idx) => (
                    <div key={idx} className="flex items-center gap-2 bg-slate-50 p-2 rounded-lg border border-slate-150">
                      <span className="text-emerald-500 font-black">✓</span>
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        );
      case 4: // Paso 5: Cierre Metodológico
        return (
          <div className="space-y-4 font-sans text-center">
            <span className="text-[9px] bg-emerald-100 text-emerald-700 font-black px-2.5 py-0.5 rounded-full uppercase tracking-wider">
              Paso 5: Cierre y Pregunta de Reflexión
            </span>
            
            <div className="border border-dashed border-emerald-300 rounded-3xl p-6 bg-emerald-50/10 space-y-3.5">
              <div className="w-12 h-12 bg-emerald-100 rounded-full flex items-center justify-center mx-auto text-emerald-700 animate-bounce">
                <Award className="w-6 h-6" />
              </div>
              <h4 className="text-xs font-black text-slate-800 uppercase tracking-wide">
                ¡Has completado toda la guía de pasos!
              </h4>
              <p className="text-[11px] text-slate-500 max-w-sm mx-auto leading-relaxed font-semibold">
                ¡Has completado exitosamente todos los pasos de esta actividad!
              </p>
              <div className="bg-emerald-50 border border-emerald-150 p-3 rounded-xl inline-block max-w-xs text-[10px] text-emerald-800 font-extrabold">
                💡 ¡Ahora responde la pregunta clave de reflexión en el panel derecho para obtener tu insignia dorada!
              </div>
            </div>
          </div>
        );
      default:
        return null;
    }
  }

  return <p className="text-[10px] text-slate-500 italic font-sans">Completa el paso sugerido para avanzar.</p>;
};

interface VistaActividadProps {
  actividad: Actividad;
  progreso: ProgresoActividad | undefined;
  onUpdateProgreso: (actividadId: string, progreso: ProgresoActividad) => void;
  onBack: () => void;
}

export default function VistaActividad({
  actividad,
  progreso,
  onUpdateProgreso,
  onBack,
}: VistaActividadProps) {

  // Local state for Collapsible Plan B
  const [planBAbierto, setPlanBAbierto] = useState(false);
  const [pasoActivo, setPasoActivo] = useState<number>(0);
  const [nombreEstudiante, setNombreEstudiante] = useState(() => {
    return localStorage.getItem("ctc_nombre_estudiante") || "";
  });
  const [showSavedFeedback, setShowSavedFeedback] = useState(false);
  const [showCelebration, setShowCelebration] = useState(false);

  // States for Mock Video Tutorial Player
  const [mockVideoPlaying, setMockVideoPlaying] = useState(false);
  const [mockVideoProgress, setMockVideoProgress] = useState(0);

  // Simular la barra de progreso del video mockup
  useEffect(() => {
    let interval: any;
    if (mockVideoPlaying) {
      interval = setInterval(() => {
        setMockVideoProgress((prev) => {
          if (prev >= 100) {
            setMockVideoPlaying(false);
            return 0;
          }
          return prev + 2;
        });
      }, 200);
    } else {
      setMockVideoProgress(0);
    }
    return () => clearInterval(interval);
  }, [mockVideoPlaying]);

  // Clickable interactive seek/scrub progress bar handler
  const handleProgressBarClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const clickX = e.clientX - rect.left;
    const percentage = Math.max(0, Math.min(100, (clickX / rect.width) * 100));
    setMockVideoProgress(percentage);
  };

  // States for Interactive Simulators
  // A1: Prompt Battle
  const [a1SelectedType, setA1SelectedType] = useState<"directo" | "estructurado" | null>(null);
  
  // B1: Tres IAs
  const [b1Question, setB1Question] = useState("");
  const [b1Comparing, setB1Comparing] = useState(false);
  const [b1HasResult, setB1HasResult] = useState(false);

  // C1: Una canción
  const [c1Genre, setC1Genre] = useState<"trap" | "cumbia" | "acustico" | null>(null);
  const [c1Generating, setC1Generating] = useState(false);
  const [c1AudioPlaying, setC1AudioPlaying] = useState(false);

  // D1: El podcast
  const [d1Career, setD1Career] = useState<"tech" | "design" | "health" | "content" | null>(null);
  const [d1PodcastPlaying, setD1PodcastPlaying] = useState(false);
  const [d1PodcastStep, setD1PodcastStep] = useState(0);

  // E1: Algoritmo
  const [e1Hashtags, setE1Hashtags] = useState<string[]>([]);
  const [e1Decoding, setE1Decoding] = useState(false);
  const [e1DecodedProfile, setE1DecodedProfile] = useState<any | null>(null);

  // Initialize progress state
  const totalPasos = actividad.pasos.length;
  const pasosCompletados = progreso?.pasosCompletados || Array(totalPasos).fill(false);
  const checklistCompletado = progreso?.checklistCompletado || Array(4).fill(false);
  const respuestasReflexion = progreso?.respuestasReflexion || {};

  const handleNombreChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    setNombreEstudiante(val);
    localStorage.setItem("ctc_nombre_estudiante", val);
  };

  // Helper to update progress state
  const updateState = (
    newPasos: boolean[],
    newChecklist: boolean[],
    newRespuestas: { [key: string]: string }
  ) => {
    const isCompletada = newChecklist.every(Boolean) && newPasos.some(Boolean);
    
    onUpdateProgreso(actividad.id, {
      pasosCompletados: newPasos,
      checklistCompletado: newChecklist,
      respuestasReflexion: newRespuestas,
      completada: isCompletada,
    });
  };

  const handlePasoToggle = (index: number) => {
    const nextPasos = [...pasosCompletados];
    nextPasos[index] = !nextPasos[index];
    updateState(nextPasos, checklistCompletado, respuestasReflexion);
  };

  const handleChecklistToggle = (index: number) => {
    const nextChecklist = [...checklistCompletado];
    nextChecklist[index] = !nextChecklist[index];
    updateState(pasosCompletados, nextChecklist, respuestasReflexion);
  };

  const handleInputChange = (campoId: string, valor: string) => {
    const nextRespuestas = { ...respuestasReflexion, [campoId]: valor };
    updateState(pasosCompletados, checklistCompletado, nextRespuestas);
  };

  const handleReset = () => {
    if (confirm("¿Deseas reiniciar tu progreso en esta actividad para volver a empezar?")) {
      updateState(
        Array(totalPasos).fill(false),
        Array(4).fill(false),
        {}
      );
      // Reset simulator states
      setA1SelectedType(null);
      setB1Question("");
      setB1HasResult(false);
      setC1Genre(null);
      setC1AudioPlaying(false);
      setD1Career(null);
      setD1PodcastPlaying(false);
      setE1Hashtags([]);
      setE1DecodedProfile(null);
    }
  };

  const saveToLocalFeedback = () => {
    setShowSavedFeedback(true);
    setTimeout(() => setShowSavedFeedback(false), 2000);
  };

  const isReadyToComplete = checklistCompletado.every(Boolean) && pasosCompletados.some(Boolean);

  // Audio Equalizer effect for Suno AI simulation
  const [eqHeights, setEqHeights] = useState([20, 40, 15, 60, 30]);
  useEffect(() => {
    let interval: any;
    if (c1AudioPlaying || d1PodcastPlaying) {
      interval = setInterval(() => {
        setEqHeights([
          Math.floor(Math.random() * 50) + 10,
          Math.floor(Math.random() * 50) + 10,
          Math.floor(Math.random() * 50) + 10,
          Math.floor(Math.random() * 50) + 10,
          Math.floor(Math.random() * 50) + 10,
        ]);
      }, 150);
    }
    return () => clearInterval(interval);
  }, [c1AudioPlaying, d1PodcastPlaying]);

  // Synthesizer Web Audio API cleanup effect
  useEffect(() => {
    return () => {
      musicSynthesizer.stop();
    };
  }, []);

  // Podcast dialogue simulation
  const podcastDialogues: Record<string, Array<{ speaker: string; text: string }>> = {
    tech: [
      { speaker: "🎙️ Diego (IA)", text: "¡Hola! Bienvenidos a este podcast interactivo. Hoy analizaremos el futuro de los desarrolladores de software con la llegada de la IA generativa." },
      { speaker: "🎙️ Camila (IA)", text: "Exacto, Diego. Muchos creen que la IA va a reemplazar a los programadores, pero las fuentes indican que el rol está cambiando hacia la arquitectura y supervisión de código." },
      { speaker: "🎙️ Diego (IA)", text: "Sí, ahora un programador es como un director de orquesta. Escribe menos líneas repetitivas y pasa más tiempo diseñando sistemas robustos y seguros." },
      { speaker: "🎙️ Camila (IA)", text: "Increíble. Esto significa que estudiar tecnología sigue siendo el futuro número uno, pero potenciado por habilidades críticas de lógica y prompts avanzados." }
    ],
    design: [
      { speaker: "🎙️ Diego (IA)", text: "Hola creadores. Hoy debatimos sobre el Diseño Gráfico en la era de Midjourney y Firefly. ¿El arte humano está en riesgo?" },
      { speaker: "🎙️ Camila (IA)", text: "Para nada, Diego. La IA genera píxeles a gran velocidad, pero no entiende la identidad de marca, el corazón del cliente ni el propósito emocional." },
      { speaker: "🎙️ Diego (IA)", text: "Totalmente de acuerdo. Los diseñadores del futuro usarán la IA para crear 50 bocetos en minutos, y luego usarán su ojo experto para perfeccionar la mejor pieza." },
      { speaker: "🎙️ Camila (IA)", text: "Es decir, la IA automatiza la producción pesada, pero la dirección creativa sigue siendo 100% humana." }
    ],
    health: [
      { speaker: "🎙️ Diego (IA)", text: "Bienvenidos al futuro de la Medicina. Hoy analizamos cómo las redes neuronales ayudan a detectar diagnósticos complejos." },
      { speaker: "🎙️ Camila (IA)", text: "Es un avance brutal. Las herramientas analizan radiografías con una precisión milimétrica, encontrando patrones invisibles para el ojo humano." },
      { speaker: "🎙️ Diego (IA)", text: "Pero ojo: una pantalla no puede dar consuelo, ni explicar un tratamiento con empatía a una familia en un momento difícil." },
      { speaker: "🎙️ Camila (IA)", text: "Exacto. El médico del futuro se apoyará en la IA para diagnosticar mejor, liberando tiempo para enfocarse en la atención humana y el cuidado real." }
    ],
    content: [
      { speaker: "🎙️ Diego (IA)", text: "Hola a todos. Hoy hablamos del mundo de la creación de contenido y redes sociales en el 2026. ¿Se cansarán las audiencias de la IA?" },
      { speaker: "🎙️ Camila (IA)", text: "La gente ya nota la diferencia. Las narraciones hechas 100% con voces sintéticas aburren rápido porque les falta alma, humor local y anécdotas reales." },
      { speaker: "🎙️ Diego (IA)", text: "Totalmente. El creador que triunfa hoy usa IA para investigar y editar rápido, pero aporta su propia personalidad, imperfecciones y carisma frente a la cámara." },
      { speaker: "🎙️ Camila (IA)", text: "En resumen: la IA es tu asistente de investigación, pero tú eres la estrella del canal." }
    ]
  };

  useEffect(() => {
    let interval: any;
    if (d1PodcastPlaying) {
      interval = setInterval(() => {
        setD1PodcastStep(prev => {
          if (d1Career && prev < (podcastDialogues[d1Career]?.length || 1) - 1) {
            return prev + 1;
          } else {
            clearInterval(interval);
            setD1PodcastPlaying(false);
            return prev;
          }
        });
      }, 4000);
    }
    return () => clearInterval(interval);
  }, [d1PodcastPlaying, d1Career]);

  // E1 Hashtag handler
  const toggleHashtag = (tag: string) => {
    if (e1Hashtags.includes(tag)) {
      setE1Hashtags(e1Hashtags.filter(t => t !== tag));
    } else {
      if (e1Hashtags.length < 3) {
        setE1Hashtags([...e1Hashtags, tag]);
      } else {
        alert("Elige un máximo de 3 temas de recomendación.");
      }
    }
  };

  // Run decoder simulation
  const decodeProfile = () => {
    if (e1Hashtags.length === 0) {
      alert("Por favor elige al menos un hashtag para analizar.");
      return;
    }
    setE1Decoding(true);
    setTimeout(() => {
      let archetype = "El Explorador Curioso";
      let description = "Consumes contenido variado, pero buscas activamente aprender cosas nuevas o divertirte con retos inteligentes.";
      let advertisers = ["Marcas de tecnología", "Cursos en línea interactivos", "Zapatillas de colección"];
      
      if (e1Hashtags.includes("#Gaming") || e1Hashtags.includes("#TrapYMusica")) {
        archetype = "El Pro-Gamer Competitivo";
        description = "Tu algoritmo te mantiene enfocado en dinámicas de alto ritmo, reflejos rápidos y cultura urbana actual.";
        advertisers = ["Bebidas energéticas", "Hardware de PC y Consolas", "Festivales de música urbana"];
      } else if (e1Hashtags.includes("#EstudioMotivacion") || e1Hashtags.includes("#CienciaYFuturo")) {
        archetype = "El Futurista de Alto Desempeño";
        description = "Estás moldeando tu feed para obtener consejos de productividad, hacks científicos y perspectivas del mañana profesional.";
        advertisers = ["Apps de organización", "Libros y audiolibros de divulgación", "Suscripciones premium de IA"];
      } else if (e1Hashtags.includes("#ModaAesthetic") || e1Hashtags.includes("#MemesYHumor")) {
        archetype = "El Creador de Tendencias Divertido";
        description = "Buscas inspiración estética visual mezclada con desconexión y dosis constantes de humor colombiano.";
        advertisers = ["Tiendas de ropa streetwear", "Servicios de streaming de series", "Bebidas refrescantes de moda"];
      }

      setE1DecodedProfile({ archetype, description, advertisers });
      setE1Decoding(false);

      // Save to reflections automatically to assist the teenager
      const updatedRef = {
        ...respuestasReflexion,
        "E1_frase_cree": `Cree que soy un "${archetype}" que se interesa por ${e1Hashtags.join(", ")}.`,
        "E1_frase_parece": `Me parece bastante acertado porque el análisis de ${e1Hashtags.join(" y ")} concuerda con lo que paso viendo en mis tiempos libres.`
      };
      updateState(pasosCompletados, checklistCompletado, updatedRef);

    }, 1800);
  };

  const handleCompleteActivity = () => {
    // Save to local storage that the activity was officially completed
    const finalChecklist = Array(4).fill(true);
    const finalPasos = [...pasosCompletados].map(() => true);
    updateState(finalPasos, finalChecklist, respuestasReflexion);
    setShowCelebration(true);
  };

  return (
    <div className="w-full bg-white rounded-3xl border border-slate-100 shadow-xl overflow-hidden" id="workspace-container">
      
      {/* Celebration Modal Overlay */}
      {showCelebration && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-md flex items-center justify-center p-4 z-50 animate-fade-in">
          <div className="bg-white rounded-3xl p-6 md:p-8 max-w-lg w-full text-center border border-slate-100 shadow-2xl relative overflow-hidden">
            {/* Ambient visual background inside modal */}
            <div className="absolute right-0 top-0 w-32 h-32 bg-violet-100 rounded-full blur-3xl opacity-60 -z-10" />
            <div className="absolute left-0 bottom-0 w-32 h-32 bg-teal-100 rounded-full blur-3xl opacity-60 -z-10" />

            <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-2xl flex items-center justify-center mx-auto mb-4 border border-emerald-200">
              <Award className="w-8 h-8" />
            </div>

            <h3 className="text-2xl font-black text-slate-900 tracking-tight">
              ¡Buen trabajo, {nombreEstudiante || "Explorador"}!
            </h3>
            <p className="text-sm text-slate-500 mt-2 font-medium">
              Tu práctica ha sido guardada con éxito en tu navegador.
            </p>

            <div className="my-6 bg-slate-50 p-5 rounded-2xl border border-slate-150 text-left space-y-3">
              <p className="text-xs text-slate-700 leading-relaxed font-semibold flex gap-2">
                <span className="text-teal-600">🌟</span> No necesitas entregar archivos para esta práctica libre.
              </p>
              <p className="text-xs text-slate-700 leading-relaxed font-semibold flex gap-2">
                <span className="text-teal-600">🚀</span> ¡Te recomendamos tomarle una captura de pantalla a tu trabajo y compartir tus reflexiones con otros estudiantes en el <strong>Foro de Campus CTC</strong>!
              </p>
            </div>

            <div className="flex gap-3">
              <button
                onClick={() => {
                  setShowCelebration(false);
                  onBack();
                }}
                className="flex-1 bg-violet-600 hover:bg-violet-700 text-white font-bold text-xs py-3 rounded-xl shadow-lg transition-all hover:scale-[1.02] cursor-pointer"
              >
                Volver al Tablero
              </button>
              <button
                onClick={() => {
                  setShowCelebration(false);
                }}
                className="px-4 py-3 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs rounded-xl transition-all cursor-pointer"
              >
                Seguir Editando
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Dynamic Header with Modern Gradient and Background Image Cover */}
      <div className="relative overflow-hidden text-white" id="vista-actividad-header">
        {/* Background image cover with rich overlay */}
        <div className="absolute inset-0 z-0">
          <img
            src={activityCovers[actividad.id]}
            alt={actividad.titulo}
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover blur-[3px] opacity-30 scale-105"
          />
          <div className={`absolute inset-0 bg-gradient-to-r ${
            actividad.dimension === "lenguaje" ? "from-violet-600/90 to-indigo-700/95" :
            actividad.dimension === "decisiones" ? "from-teal-600/90 to-emerald-700/95" :
            actividad.dimension === "creacion" ? "from-rose-500/90 to-orange-600/95" :
            actividad.dimension === "trabajo" ? "from-blue-600/90 to-indigo-700/95" :
            "from-amber-500/90 to-rose-600/95"
          }`} />
        </div>

        {/* Header content wrapping */}
        <div className="relative z-10 p-6 md:p-8">
          {/* Back button */}
          <button
            onClick={onBack}
            id="btn-volver"
            className="flex items-center gap-2 text-xs font-bold bg-white/10 hover:bg-white/20 px-3.5 py-1.5 rounded-full transition-all text-white border border-white/10 mb-6 cursor-pointer focus:outline-hidden"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Volver al Tablero</span>
          </button>

          {/* Header content */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <h2 className="text-2xl md:text-3.5xl font-black font-display leading-none tracking-tight">
                {actividad.titulo}
              </h2>
              <p className="text-sm text-amber-200 font-extrabold mt-2.5 italic font-display">
                {getObjetivoActividad(actividad.id)}
              </p>
            </div>

            <div className="flex flex-col gap-2 bg-black/15 p-3.5 rounded-2xl border border-white/10 self-start md:self-auto shrink-0 backdrop-blur-xs">
              <div className="flex items-center gap-1.5 text-white">
                <Wrench className="w-4 h-4 text-amber-300 shrink-0 animate-spin" style={{ animationDuration: '6s' }} />
                <div>
                  <p className="text-[9px] text-white/70 uppercase tracking-wider font-bold leading-none">Herramientas de Práctica</p>
                </div>
              </div>
              {renderToolBadges(actividad.herramientas)}
            </div>
          </div>
        </div>
      </div>

      {/* Main content - Stacked sequential flow for high engagement (15-17 year olds) */}
      <div className="flex flex-col gap-8 p-4 md:p-8 max-w-4xl mx-auto bg-slate-50/20">
        
        {/* Block 1: El Desafío y Guía de Pasos */}
        <div className="w-full bg-white rounded-3xl border border-slate-200/80 p-6 md:p-8 shadow-sm">
          
          {/* Interactive Mock Video Player (15-second screencast mockup) */}
          <div className="mb-6 rounded-2xl overflow-hidden border border-slate-200/90 shadow-md relative group bg-slate-950">
            {mockVideoPlaying ? (() => {
              const activeCover = realPlatformScreenshots[actividad.id] || activityCovers[actividad.id];
              const getPromptForActivity = (id: string) => {
                switch (id) {
                  case "A1": return "Actúa como un profesor streamer con humor de Twitch. Explícame la fotosíntesis en 3 puntos con emojis.";
                  case "A2": return "Crea una plantilla de estudio para un examen de Historia sobre el Imperio Romano. Incluye 5 preguntas clave.";
                  case "A3": return "Sincronizando pistas de audio explicativas con subtítulos automáticos para Biología...";
                  case "B1": return "¿Los algoritmos de recomendación realmente reducen nuestra capacidad de atención a largo plazo?";
                  case "B2": return "Busca el caso de la IA de Stanford de 2018 que diagnosticó cáncer de piel mejor que dermatólogos.";
                  case "B3": return "Redacta una regla justa para el uso de ChatGPT en entregas de ensayos escolares...";
                  case "C1": return "heavy trap, melancholy synth, latin flute, emotional lyrics about my street";
                  case "C2": return "Generando locución con tono de voz realista, pausado y con acento hispano para mi campaña...";
                  case "C3": return "póster de concienciación sobre salud mental, estilo ilustración minimalista, colores pastel cálidos";
                  case "D1": return "Generando Audio Overview para los reportes de futuro_tecnologico_2026.pdf...";
                  case "D2": return "Genera un script para automatizar la extracción de resúmenes de mis apuntes en Google Docs...";
                  case "D3": return "Conectando disparador Google Forms con acción en Google Sheets y correo automático...";
                  case "E1": return "Mis sugerencias de feed son: zapatillas retro, memes de gatitos, tutorial de Python, trap de Argentina. Dame mi perfil publicitario.";
                  case "E2": return "Imagen fotorrealista de una pizza de pepperoni flotante en el espacio exterior, estilo 3D vibrante";
                  case "E3": return "Analiza las cartas de mi yo del futuro y haz un mapa de ruta para mi carrera en el 2035...";
                  default: return "Configurando parámetros de práctica con Inteligencia Artificial...";
                }
              };

              const getResponseForActivity = (id: string) => {
                switch (id) {
                  case "A1": return "🎮 ¡¿Qué pasa chat?! Hoy vamos a ver cómo las plantas craftean su energía usando luz solar y agua de la tierra. Básicamente es una mini-cocina biológica en cada hoja que convierte la luz solar en azúcar deliciosa.";
                  case "A2": return "Guía de estudio generada con éxito en Google Docs: 5 preguntas clave con respuestas críticas y analogías cotidianas para dominar el examen de Historia sobre el Imperio Romano.";
                  case "A3": return "Subtítulos interactivos sincronizados con la pista de audio explicativa en CapCut. El video tutorial para Biología está listo para exportarse en 1080p.";
                  case "B1": return "Diferencias clave:\n• ChatGPT: Analítico con viñetas lógicas.\n• Gemini: Conversacional y empático con ejemplos recientes.\n• Perplexity: Académico con citas verificadas de Stanford [1] y MIT [2].";
                  case "B2": return "Encontradas 5 fuentes validadas en Stanford Medicine [1] y Nature [2]. El algoritmo demostró un 94% de precisión en diagnósticos cutáneos avanzados.";
                  case "B3": return "Código ético consolidado: 'Regla de Transparencia del Estudiante'. Se exige declarar formalmente el uso de la IA y el prompt utilizado en la fase de borrador.";
                  case "C1": return "Pista de música creada en Suno AI: 'Calle Dreams' (Trap Melancólico, 130 BPM). Sintetizando frecuencias bajas y flauta andina en la mezcla estéreo principal.";
                  case "C2": return "Locución generada de 60 segundos en ElevenLabs utilizando la voz ultra-realista 'Emilio' con modulación humana. Cargada y alineada en la línea de tiempo de CapCut.";
                  case "C3": return "4 propuestas de diseño minimalista creadas en Canva Magic Media. Seleccionada la paleta pastel cálida con ilustración integrada para el afiche de impacto social.";
                  case "D1": return "Conversación de audio creada en NotebookLM: Diego y Camila discuten con voces 100% realistas y expresiones humanas los puntos clave de futuro_tecnologico_2026.pdf.";
                  case "D2": return "Script de automatización de Google Apps Script generado. Formatea resúmenes de apuntes, añade etiquetas de temas clave y guarda versiones en Google Docs de forma automática.";
                  case "D3": return "Trigger activo en Make.com: Cada respuesta de Google Forms actualiza la planilla de Google Sheets y redacta un correo de confirmación personalizado en Gmail.";
                  case "E1": return "Perfil publicitario detectado por el algoritmo: Consumidor proactivo, apasionado del calzado de moda urbana, memes de entretenimiento y de aprender programación.";
                  case "E2": return "Afiche fotorrealista de noticia de pizza espacial generado en Canva. Diseñado para entrenar el ojo crítico contra bulos informativos y verificar fuentes.";
                  case "E3": return "Mapa de ruta 2035 completado en NotebookLM: Foco estratégico en el diseño de prompts para agentes autónomos y oratoria persuasiva como habilidades críticas del futuro.";
                  default: return "Resultado optimizado de la práctica. Se han cumplido todos los criterios éticos y técnicos del entregable.";
                }
              };

              const fullPrompt = getPromptForActivity(actividad.id);
              let typedPrompt = "";
              if (mockVideoProgress < 30) {
                const charsCount = Math.floor((mockVideoProgress / 30) * fullPrompt.length);
                typedPrompt = fullPrompt.slice(0, charsCount) + "▌";
              } else {
                typedPrompt = fullPrompt;
              }

              // Calculate simulated cursor position
              let cursorX = 15;
              let cursorY = 80;
              let showClickRipple = false;

              if (mockVideoProgress < 30) {
                const ratio = mockVideoProgress / 30;
                cursorX = 15 + (45 - 15) * ratio;
                cursorY = 80 + (40 - 80) * ratio;
              } else if (mockVideoProgress >= 30 && mockVideoProgress < 35) {
                cursorX = 45;
                cursorY = 40;
                showClickRipple = true;
              } else if (mockVideoProgress >= 35 && mockVideoProgress < 70) {
                const ratio = (mockVideoProgress - 35) / 35;
                cursorX = 45 + (75 - 45) * ratio;
                cursorY = 40 + (65 - 40) * ratio;
              } else if (mockVideoProgress >= 70 && mockVideoProgress < 75) {
                cursorX = 75;
                cursorY = 65;
                showClickRipple = true;
              } else {
                const ratio = (mockVideoProgress - 75) / 25;
                cursorX = 75 + (20 - 75) * ratio;
                cursorY = 65 + (30 - 65) * ratio;
              }

              return (
                <div className="relative aspect-video flex flex-col justify-between p-4 bg-slate-950 overflow-hidden animate-fade-in font-mono text-xs text-white select-none">
                  {/* Real platform screenshot background of the active activity */}
                  <img
                    src={activeCover}
                    alt="Captura de pantalla de la plataforma"
                    referrerPolicy="no-referrer"
                    className="absolute inset-0 w-full h-full object-cover opacity-30 z-0 select-none pointer-events-none"
                  />
                  {/* Subtle vignette/gradient over background */}
                  <div className="absolute inset-0 bg-radial-gradient from-transparent to-slate-950/80 z-0 pointer-events-none" />

                  <div className="relative z-10 flex items-center justify-between border-b border-white/10 pb-2 bg-slate-950/50 p-1.5 rounded-lg backdrop-blur-xs">
                    <span className="text-[10px] text-teal-400 font-bold flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse" />
                      DEMO EN VIVO ACTIVADA
                    </span>
                    <span className="text-[10px] text-slate-300 font-bold">
                      0:{(Math.floor(mockVideoProgress * 0.15)).toString().padStart(2, "0")} / 0:15
                    </span>
                  </div>

                  {/* Video Simulation Content */}
                  <div className="relative z-10 flex-1 flex flex-col justify-center text-center p-2.5 sm:p-4">
                    {/* Floating Prompt Box (typing simulation) */}
                    <div className="bg-slate-900/95 border border-white/20 p-3 rounded-xl shadow-2xl text-left w-full max-w-sm sm:max-w-md mx-auto transition-all duration-300">
                      <div className="flex items-center gap-1.5 mb-1.5 text-slate-400 text-[8.5px] uppercase font-black tracking-wider">
                        <Sparkles className="w-3 h-3 text-violet-400 animate-spin" style={{ animationDuration: '4s' }} />
                        <span>Escribiendo Instrucción...</span>
                      </div>
                      <p className="text-[10px] sm:text-[11px] font-semibold text-white leading-relaxed italic">
                        "{typedPrompt}"
                      </p>
                    </div>

                    {/* Floating Output Box (shows up when progress >= 35) */}
                    {mockVideoProgress >= 35 && (
                      <div className="bg-slate-950/95 border border-emerald-500/30 p-3 rounded-xl shadow-2xl text-left w-full max-w-sm sm:max-w-md mx-auto mt-2 border-l-4 border-l-emerald-500 animate-fade-in">
                        <div className="flex items-center gap-1.5 mb-1 text-emerald-400 text-[8.5px] uppercase font-black tracking-wider">
                          <Check className="w-3 h-3 text-emerald-400" />
                          <span>Respuesta de {actividad.herramientas[0] || "IA"}</span>
                        </div>
                        <p className="text-[9.5px] sm:text-[10px] font-semibold text-slate-200 leading-relaxed whitespace-pre-line">
                          {getResponseForActivity(actividad.id)}
                        </p>
                      </div>
                    )}
                  </div>

                  {/* Click animation ripple */}
                  {showClickRipple && (
                    <span 
                      className="absolute z-20 w-10 h-10 rounded-full bg-violet-400/40 border-2 border-violet-400 animate-ping"
                      style={{
                        left: `${cursorX}%`,
                        top: `${cursorY}%`,
                        transform: 'translate(-50%, -50%)',
                      }}
                    />
                  )}

                  {/* Simulated Mouse Cursor */}
                  <svg 
                    className="w-5 h-5 text-white drop-shadow-[0_2px_5px_rgba(0,0,0,0.9)] fill-white absolute z-20 pointer-events-none transition-all duration-100 ease-out" 
                    style={{
                      left: `${cursorX}%`,
                      top: `${cursorY}%`,
                    }} 
                    viewBox="0 0 24 24"
                  >
                    <path d="M3 3l7.07 16.97 2.51-7.39 7.39-2.51L3 3z" stroke="currentColor" strokeWidth="2" strokeLinejoin="miter"/>
                  </svg>

                  {/* Interactive Clickable Seek Progress Bar */}
                  <div className="relative z-10 space-y-1.5 pt-2 border-t border-white/10 bg-slate-950/50 p-2 rounded-lg backdrop-blur-xs select-none">
                    <div 
                      onClick={handleProgressBarClick}
                      className="h-2 w-full bg-white/20 hover:bg-white/35 rounded-full overflow-hidden cursor-pointer relative transition-colors"
                      title="Haz clic o arrastra para adelantar el video tutorial"
                    >
                      <div className="h-full bg-gradient-to-r from-violet-500 to-indigo-500 transition-all duration-200" style={{ width: `${mockVideoProgress}%` }} />
                    </div>
                    <div className="flex justify-between items-center text-[9px] text-slate-300 font-sans font-bold">
                      <button 
                        onClick={() => setMockVideoPlaying(false)} 
                        className="bg-white/10 hover:bg-violet-600 text-white p-1 rounded-full transition-all cursor-pointer"
                        title="Pausar video"
                      >
                        <Pause className="w-3 h-3" />
                      </button>
                      <span className="text-[8.5px] tracking-wide text-slate-300">Interactúa arrastrando la barra • Demostración Fotorrealista de la Plataforma</span>
                    </div>
                  </div>
                </div>
              );
            })() : (
              <div className="relative aspect-video flex flex-col justify-end p-5">
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/45 to-transparent z-10" />
                
                {/* Custom static background cover - uses realistic screenshots for creator/innovator */}
                <img
                  src={realPlatformScreenshots[actividad.id] || activityCovers[actividad.id]}
                  alt="Portada de Video Tutorial"
                  referrerPolicy="no-referrer"
                  className="absolute inset-0 w-full h-full object-cover z-0 group-hover:scale-[1.02] transition-transform duration-500"
                />

                <div className="relative z-20 space-y-1.5 text-left">
                  <span className="text-[9px] font-black text-violet-400 uppercase tracking-wider bg-violet-500/20 border border-violet-500/30 px-2.5 py-0.5 rounded-full backdrop-blur-md inline-block">
                    🎮 VIDEO TUTORIAL EXPRESS
                  </span>
                  <h3 className="text-sm md:text-base font-black text-white tracking-tight">
                    Mira cómo usar la herramienta en un video corto
                  </h3>
                  <p className="text-[10px] md:text-xs text-slate-300 max-w-sm leading-relaxed font-semibold">
                    Un resumen visual súper rápido de la plataforma para entender el hack secreto de la herramienta real.
                  </p>
                  <button
                    onClick={() => {
                      setMockVideoPlaying(true);
                      setMockVideoProgress(0);
                    }}
                    className="mt-1 bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-700 hover:to-indigo-700 text-white font-black text-[10px] px-4 py-2 rounded-xl flex items-center gap-1.5 shadow-md hover:scale-[1.02] active:scale-[0.98] transition-all cursor-pointer"
                  >
                    <Play className="w-3 h-3 fill-white" />
                    <span>Reproducir Video Demo</span>
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Motivation card / El Desafío */}
          <div className="bg-gradient-to-tr from-violet-500/5 to-indigo-500/10 border-l-4 border-violet-500 p-4 rounded-r-2xl mb-6 shadow-2xs">
            <h4 className="text-[9px] font-black uppercase tracking-widest text-violet-700 mb-0.5 font-mono">
              🚀 El Desafío de Práctica
            </h4>
            <p className="text-slate-700 italic text-xs leading-relaxed font-semibold">
              "{actividad.detonante}"
            </p>
          </div>

          {/* Con estas herramientas vas a trabajar Section */}
          <div className="bg-slate-50 border border-slate-150 p-6 rounded-2xl mb-6">
            <h4 className="text-sm font-black uppercase tracking-wider text-slate-800 mb-4 flex items-center gap-2 font-display">
              <Sparkles className="w-5 h-5 text-violet-600 animate-pulse" />
              Con estas herramientas vas a trabajar:
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {actividad.herramientas.map((tool, idx) => {
                const desc = getToolSimpleDescription(tool);
                return (
                  <div key={idx} className="flex items-center gap-4 bg-white border border-slate-200 p-4 rounded-2xl shadow-xs hover:shadow-sm transition-all duration-200">
                    <div className="w-14 h-14 rounded-xl bg-slate-50 flex items-center justify-center shrink-0 border border-slate-100 shadow-3xs [&_svg]:w-7 [&_svg]:h-7 [&_svg]:shrink-0">
                      {renderBrandIconSVG(tool)}
                    </div>
                    <div className="text-xs space-y-1">
                      <strong className="text-sm font-extrabold text-slate-900 block tracking-tight font-display">{tool}</strong>
                      <span className="text-slate-500 leading-relaxed font-semibold block">{desc}</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Steps panel - Fully expanded for immediate visual reading (no click-to-reveal dropdowns) */}
          <div className="space-y-4">
            <div className="flex items-center gap-2 mb-2">
              <span className="flex items-center justify-center w-6 h-6 rounded-full bg-violet-100 text-violet-700 text-xs font-black">
                📋
              </span>
              <h3 className="text-base font-black text-slate-800 tracking-tight">
                Ruta Paso a Paso con IA
              </h3>
            </div>
            
            <div className="grid grid-cols-1 gap-5">
              {actividad.pasos.map((paso, index) => {
                const isChecked = pasosCompletados[index] || false;
                return (
                  <div 
                    key={index} 
                    className={`border rounded-2xl p-4 md:p-5 transition-all duration-300 bg-white ${
                      isChecked 
                        ? "border-emerald-150 shadow-2xs" 
                        : "border-slate-150 shadow-xs hover:border-violet-300"
                    }`}
                  >
                    {/* Header of step */}
                    <div className="flex items-center justify-between gap-3 border-b border-slate-100 pb-2.5 mb-3">
                      <div className="flex items-center gap-2">
                        <span className={`flex items-center justify-center w-6 h-6 rounded-lg text-xs font-black ${
                          isChecked 
                            ? "bg-emerald-100 text-emerald-800" 
                            : "bg-slate-100 text-slate-700"
                        }`}>
                          {index + 1}
                        </span>
                        <span className="text-[9px] font-black text-slate-400 uppercase tracking-wider">
                          Paso de Práctica
                        </span>
                      </div>

                      {/* Done Toggle Button */}
                      <button
                        onClick={() => handlePasoToggle(index)}
                        className={`flex items-center gap-1 px-2.5 py-1 rounded-full text-[9px] font-extrabold border transition-all cursor-pointer ${
                          isChecked
                            ? "bg-emerald-50 border-emerald-200 text-emerald-700 hover:bg-emerald-100"
                            : "bg-white border-slate-200 hover:border-violet-200 text-slate-500 hover:text-violet-700"
                        }`}
                      >
                        <Check className={`w-3 h-3 ${isChecked ? "text-emerald-600 stroke-[3]" : "text-slate-300"}`} />
                        <span>{isChecked ? "¡Completado!" : "Marcar Hecho"}</span>
                      </button>
                    </div>

                    {/* Step Instruction */}
                    <p className="text-xs md:text-sm text-slate-800 font-semibold leading-relaxed mb-4">
                      {paso}
                    </p>

                    {/* Instant Display of Visual Guide / Tips (No dropdown clicking required) */}
                    <div className="bg-slate-50 border border-slate-150 rounded-xl p-3.5 space-y-2 text-left">
                      <div className="text-[9px] font-black text-violet-600 uppercase tracking-wider flex items-center gap-1">
                        ✨ Tip de Pantalla y Ejemplo Real
                      </div>
                      <div className="text-slate-700 text-xs font-sans">
                        {renderPasoVisualGuide(actividad.id, index, actividad, respuestasReflexion, handleInputChange)}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Plan B section */}
          <div className="mt-8 pt-6 border-t border-slate-200/80">
            <button
              onClick={() => setPlanBAbierto(!planBAbierto)}
              className="flex items-center justify-between w-full p-4 rounded-xl bg-amber-50 text-amber-950 hover:bg-amber-100/70 border border-amber-200/50 transition-colors cursor-pointer"
            >
              <div className="flex items-center gap-2 text-xs font-extrabold">
                <AlertCircle className="w-4 h-4 text-amber-600 shrink-0" />
                <span>¿No tienes internet hoy? (Plan B alternativo)</span>
              </div>
              {planBAbierto ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
            </button>
            
            {planBAbierto && (
              <div className="mt-3 p-4 rounded-xl border border-dashed border-amber-300 bg-amber-50/30 text-amber-950 text-xs leading-relaxed animate-fade-in">
                <p className="font-semibold">{actividad.planB}</p>
              </div>
            )}
          </div>
        </div>

        {/* Block 2: Laboratorio de IA Integrado (Live Simulators) */}
        <div className="w-full bg-white rounded-3xl border border-slate-200/80 p-6 md:p-8 shadow-sm flex flex-col justify-between">
          <div>
            
            {/* HIGH FIDELITY SIMULATOR AREA */}
            <div className="mb-8 p-5 bg-gradient-to-br from-violet-600/5 to-indigo-600/10 rounded-2xl border border-violet-100 relative overflow-hidden">
              <div className="absolute right-0 top-0 bg-violet-600 text-white font-extrabold text-[9px] px-2.5 py-1 rounded-bl-xl uppercase tracking-wider">
                Simulador de IA Integrado
              </div>

              <h4 className="text-xs font-extrabold text-violet-800 uppercase tracking-wider mb-3 flex items-center gap-1.5">
                <Sparkles className="w-4 h-4 text-violet-600 animate-spin" style={{ animationDuration: '4s' }} />
                ¡Pruébalo en vivo antes de ir a la herramienta real!
              </h4>

              {/* SIMULATOR A1 */}
              {actividad.id === "A1" && (
                <div className="space-y-4">
                  <p className="text-xs text-slate-600 leading-relaxed font-medium">
                    Compara cómo reacciona una IA cuando recibe un prompt simple y espontáneo, frente a uno estructurado con rol, formato y contexto.
                  </p>

                  <div className="flex gap-2">
                    <button
                      onClick={() => setA1SelectedType("directo")}
                      className={`flex-1 py-2 rounded-xl text-xs font-bold transition-all border cursor-pointer ${
                        a1SelectedType === "directo"
                          ? "bg-rose-500 border-rose-500 text-white shadow-md"
                          : "bg-white border-slate-200 text-slate-600 hover:bg-slate-50"
                      }`}
                    >
                      Opción A: Prompt Directo
                    </button>
                    <button
                      onClick={() => setA1SelectedType("estructurado")}
                      className={`flex-1 py-2 rounded-xl text-xs font-bold transition-all border cursor-pointer ${
                        a1SelectedType === "estructurado"
                          ? "bg-emerald-600 border-emerald-600 text-white shadow-md"
                          : "bg-white border-slate-200 text-slate-600 hover:bg-slate-50"
                      }`}
                    >
                      Opción B: Prompt con Contexto
                    </button>
                  </div>

                  {a1SelectedType && (
                    <div className="bg-white border border-slate-200 rounded-xl p-4 space-y-3 animate-fade-in">
                      <div>
                        <span className="text-[10px] font-bold text-slate-400 block uppercase">El prompt que escribiste:</span>
                        <p className="text-xs font-semibold text-slate-800 italic mt-0.5">
                          {a1SelectedType === "directo" 
                            ? '"Explícame la fotosíntesis"'
                            : '"Actúa como un profesor de biología de secundaria. Explícame la fotosíntesis usando una analogía cotidiana con una cocina, usa viñetas cortas y no uses tecnicismos complejos para que lo entienda un estudiante de 15 años."'}
                        </p>
                      </div>
                      <div className="border-t pt-2.5">
                        <span className="text-[10px] font-bold text-violet-600 block uppercase">Respuesta de la IA simulada:</span>
                        {a1SelectedType === "directo" ? (
                          <p className="text-xs text-slate-600 leading-relaxed mt-1 font-medium">
                            La fotosíntesis es el proceso metabólico por el cual las plantas, algas y algunas bacterias convierten la materia inorgánica (dióxido de carbono y agua) en materia orgánica (glucosa) utilizando la energía de la luz solar capturada por la clorofila, liberando oxígeno como subproducto...
                          </p>
                        ) : (
                          <div className="text-xs text-slate-600 leading-relaxed mt-1 space-y-2 font-medium">
                            <p>¡Hola! Imagina que una planta es una <strong>mini cocina biológica</strong> que prepara su propia comida:</p>
                            <ul className="list-disc pl-4 space-y-1">
                              <li><strong>Ingredientes:</strong> El dióxido de carbono del aire (el condimento) y el agua de la tierra (la base).</li>
                              <li><strong>El Chef:</strong> La clorofila, que es la que se encarga de prender los fogones capturando la luz del sol.</li>
                              <li><strong>El Platillo:</strong> Azúcar (glucosa), que la planta usa para crecer con energía.</li>
                              <li><strong>Lo que se limpia:</strong> Oxígeno extra que la cocina libera al aire para que nosotros podamos respirar.</li>
                            </ul>
                          </div>
                        )}
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* SIMULATOR B1 */}
              {actividad.id === "B1" && (
                <div className="space-y-4">
                  <p className="text-xs text-slate-600 leading-relaxed font-bold">
                    Selecciona una pregunta de interés para comparar las respuestas de las tres IAs en tiempo real:
                  </p>

                  <div className="flex flex-col gap-2">
                    {[
                      "¿La IA reemplasará los trabajos de los humanos en el futuro?",
                      "¿Cómo estudiar eficientemente para un examen difícil de Historia?",
                      "¿Los videojuegos realmente mejoran la agilidad mental?"
                    ].map((pregunta) => (
                      <button
                        key={pregunta}
                        onClick={() => {
                          setB1Question(pregunta);
                          setB1Comparing(true);
                          setB1HasResult(false);
                          setTimeout(() => {
                            setB1Comparing(false);
                            setB1HasResult(true);
                          }, 1200);
                        }}
                        className={`p-3 rounded-xl border text-left text-xs font-black transition-all cursor-pointer ${
                          b1Question === pregunta
                            ? "bg-violet-50 border-violet-500 text-violet-700 shadow-xs"
                            : "bg-slate-50 border-slate-200 text-slate-700 hover:border-slate-300 hover:bg-slate-100"
                        }`}
                      >
                        ❓ {pregunta}
                      </button>
                    ))}
                  </div>

                  {b1Comparing && (
                    <div className="flex items-center justify-center py-4 gap-2 text-xs font-bold text-violet-600">
                      <div className="w-4 h-4 rounded-full border-2 border-violet-600 border-t-transparent animate-spin" />
                      <span>Comparando respuestas en tiempo real...</span>
                    </div>
                  )}

                  {b1HasResult && (
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-3 animate-fade-in mt-3">
                      <div className="bg-white p-3 rounded-xl border border-slate-200">
                        <span className="text-[10px] font-bold text-emerald-600 uppercase block">ChatGPT</span>
                        <p className="text-[11px] text-slate-600 leading-relaxed mt-1 font-medium">
                          Tu pregunta sobre "{b1Question}" es muy interesante. Aquí tienes 3 puntos para analizar de manera objetiva: 1) Estructura, 2) Impacto y 3) Oportunidades...
                        </p>
                      </div>
                      <div className="bg-white p-3 rounded-xl border border-slate-200">
                        <span className="text-[10px] font-bold text-blue-600 uppercase block">Gemini</span>
                        <p className="text-[11px] text-slate-600 leading-relaxed mt-1 font-medium font-sans">
                          ¡Hola! Claro, investiguemos "{b1Question}". Basándonos en tendencias de Google, las personas buscan esto porque impacta directamente en sus vidas cotidianas...
                        </p>
                      </div>
                      <div className="bg-white p-3 rounded-xl border border-slate-200">
                        <span className="text-[10px] font-bold text-violet-600 uppercase block">Perplexity</span>
                        <p className="text-[11px] text-slate-600 leading-relaxed mt-1 font-mono">
                          Para responder sobre "{b1Question}", consultamos fuentes confiables [1]. La tendencia indica un aumento del 40% en búsquedas [2] y debates de expertos...
                        </p>
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* SIMULATOR C1 */}
              {actividad.id === "C1" && (
                <div className="space-y-4">
                  <p className="text-xs text-slate-600 leading-relaxed font-medium">
                    Elige un estilo para tu canción autobiográfica y simula la generación de la base musical y de la letra en Suno AI.
                  </p>

                  <div className="flex flex-col sm:flex-row gap-2">
                    {["trap", "cumbia", "acustico"].map((genre) => (
                      <button
                        key={genre}
                        onClick={() => {
                          const targetGenre = genre as any;
                          setC1Genre(targetGenre);
                          setC1Generating(true);
                          setC1AudioPlaying(true);
                          setD1PodcastPlaying(false);
                          musicSynthesizer.stop();
                          musicSynthesizer.start(targetGenre);
                          setTimeout(() => {
                            setC1Generating(false);
                          }, 450); // Fast feedback load
                        }}
                        className={`flex-1 py-2 rounded-xl text-xs font-extrabold border transition-all uppercase tracking-wider flex items-center justify-center gap-2 cursor-pointer ${
                          c1Genre === genre
                            ? "bg-gradient-to-r from-violet-600 to-indigo-600 border-violet-500 text-white shadow-md scale-[1.01]"
                            : "bg-white border-slate-200 hover:border-slate-300 text-slate-700 hover:bg-slate-50"
                        }`}
                      >
                        {genre === "trap" ? "🔥 Trap" : genre === "cumbia" ? "💃 Cumbia" : "🎸 Acústico"}
                      </button>
                    ))}
                  </div>

                  {c1Genre && !c1Generating && (
                    <div className="bg-white border border-slate-200 rounded-xl p-4 space-y-3 animate-fade-in">
                      <div className="flex items-center justify-between bg-slate-50 p-2.5 rounded-lg border border-slate-100">
                        <div className="flex items-center gap-2">
                          <Music className="w-4 h-4 text-violet-600 animate-bounce" />
                          <span className="text-xs font-bold text-slate-800">
                            {c1Genre === "trap" ? "Mi Barrio en Beats.mp3" : c1Genre === "cumbia" ? "Cumbia de la Tarde.mp3" : "Reflexión Acústica.mp3"}
                          </span>
                        </div>
                        <button
                          onClick={() => {
                            const nextState = !c1AudioPlaying;
                            setC1AudioPlaying(nextState);
                            if (nextState) {
                              setD1PodcastPlaying(false);
                              musicSynthesizer.stop();
                              musicSynthesizer.start(c1Genre);
                            } else {
                              musicSynthesizer.stop();
                            }
                          }}
                          className="bg-violet-100 hover:bg-violet-200 text-violet-700 p-1.5 rounded-lg transition-colors cursor-pointer"
                        >
                          {c1AudioPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                        </button>
                      </div>

                      {c1AudioPlaying && (
                        <div className="flex items-end gap-1 h-8 justify-center py-1">
                          {eqHeights.map((h, i) => (
                            <div
                              key={i}
                              className="bg-violet-500 w-1.5 rounded-t-sm transition-all duration-150"
                              style={{ height: `${h}%` }}
                            />
                          ))}
                        </div>
                      )}

                      <div className="border-t pt-2.5">
                        <span className="text-[10px] font-bold text-slate-400 block uppercase">Letra Generada por la IA:</span>
                        <p className="text-xs italic text-slate-700 mt-1 whitespace-pre-line leading-relaxed font-semibold">
                          {c1Genre === "trap" 
                            ? "Camino por el barrio, bajo el sol que calienta, \nla IA escribe rimas, pero mi alma es la que cuenta. \nEsquinas con historia, amigos en el juego..."
                            : c1Genre === "cumbia"
                            ? "Suena la cumbia, ritmo de mi tierra, \nlo que llevo dentro, el algoritmo no lo encierra. \nAcordeón que llora, tambor que va llamando..."
                            : "Solo mi guitarra en la noche callada, \nla IA me da acordes, pero mi voz no está cansada. \nHistorias de mi mundo que el silicio no comprende..."}
                        </p>
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* SIMULATOR D1 */}
              {actividad.id === "D1" && (
                <div className="space-y-4">
                  <p className="text-xs text-slate-600 leading-relaxed font-medium">
                    Elige una carrera profesional y dale play al simulador de podcast generado por NotebookLM para escuchar a Diego y Camila.
                  </p>

                  <div className="grid grid-cols-1 gap-2.5">
                    {[
                      { id: "tech", label: "💻 Ingeniería de Software" },
                      { id: "design", label: "🎨 Diseño Gráfico y Dirección Creativa" },
                      { id: "health", label: "🏥 Medicina y Diagnóstico Inteligente" },
                      { id: "content", label: "🎥 Creación de Contenido y Algoritmos" }
                    ].map((item) => (
                      <button
                        key={item.id}
                        onClick={() => {
                          const targetCareer = item.id as any;
                          setD1Career(targetCareer);
                          setD1PodcastStep(0);
                          setD1PodcastPlaying(true);
                          setC1AudioPlaying(false);
                          musicSynthesizer.stop();
                          musicSynthesizer.start("podcast");
                        }}
                        className={`w-full py-2.5 px-4 rounded-xl text-xs font-black border transition-all text-left flex items-center justify-between cursor-pointer ${
                          d1Career === item.id
                            ? "bg-gradient-to-r from-emerald-600 to-teal-600 border-emerald-500 text-white shadow-md scale-[1.01]"
                            : "bg-white border-slate-200 hover:border-slate-300 text-slate-700 hover:bg-slate-50"
                        }`}
                      >
                        <span>{item.label}</span>
                        {d1Career === item.id ? (
                          <span className="text-[10px] bg-white/20 px-2.5 py-0.5 rounded-full animate-pulse">
                            🎙️ Escuchando Podcast
                          </span>
                        ) : (
                          <span className="text-[10px] text-slate-400">Escuchar con un clic →</span>
                        )}
                      </button>
                    ))}
                  </div>

                  {d1Career && (
                    <div className="bg-white border border-slate-200 rounded-xl p-4 space-y-3 animate-fade-in">
                      <div className="flex items-center justify-between bg-slate-50 p-2.5 rounded-lg">
                        <div className="flex items-center gap-2">
                          <Volume2 className="w-4 h-4 text-violet-600" />
                          <span className="text-xs font-bold text-slate-800">
                            Audio Overview: {d1Career.toUpperCase()}
                          </span>
                        </div>
                        <button
                          onClick={() => {
                            if (!d1PodcastPlaying && d1PodcastStep === podcastDialogues[d1Career].length - 1) {
                              setD1PodcastStep(0);
                            }
                            const nextState = !d1PodcastPlaying;
                            setD1PodcastPlaying(nextState);
                            if (nextState) {
                              setC1AudioPlaying(false);
                              musicSynthesizer.stop();
                              musicSynthesizer.start("podcast");
                            } else {
                              musicSynthesizer.stop();
                            }
                          }}
                          className="bg-violet-100 hover:bg-violet-200 text-violet-700 p-1.5 rounded-lg transition-all cursor-pointer"
                        >
                          {d1PodcastPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                        </button>
                      </div>

                      {d1PodcastPlaying && (
                        <div className="flex items-end gap-1 h-6 justify-center">
                          {eqHeights.map((h, i) => (
                            <div
                              key={i}
                              className="bg-violet-500 w-1 rounded-t-sm transition-all duration-150"
                              style={{ height: `${h}%` }}
                            />
                          ))}
                        </div>
                      )}

                      <div className="border-t pt-2.5 max-h-[160px] overflow-y-auto space-y-2">
                        {podcastDialogues[d1Career].slice(0, d1PodcastStep + 1).map((dialogue, idx) => (
                          <div key={idx} className="text-xs animate-fade-in font-medium">
                            <span className="font-bold text-violet-600 block">{dialogue.speaker}:</span>
                            <p className="text-slate-700 italic mt-0.5">"{dialogue.text}"</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* SIMULATOR E1 */}
              {actividad.id === "E1" && (
                <div className="space-y-4">
                  <p className="text-xs text-slate-600 leading-relaxed font-medium">
                    Selecciona 2 o 3 etiquetas que describan tus búsquedas frecuentes o gustos actuales en redes sociales y descifra tu perfil publicitario.
                  </p>

                  <div className="flex flex-wrap gap-1.5">
                    {["#Gaming", "#MemesYHumor", "#EstudioMotivacion", "#TrapYMusica", "#ModaAesthetic", "#CienciaYFuturo"].map((tag) => {
                      const isSelected = e1Hashtags.includes(tag);
                      return (
                        <button
                          key={tag}
                          onClick={() => toggleHashtag(tag)}
                          className={`text-xs px-2.5 py-1.5 rounded-xl border font-semibold transition-all cursor-pointer ${
                            isSelected
                              ? "bg-violet-600 border-violet-600 text-white"
                              : "bg-white border-slate-200 text-slate-600 hover:bg-slate-50"
                          }`}
                        >
                          {tag}
                        </button>
                      );
                    })}
                  </div>

                  <button
                    onClick={decodeProfile}
                    className="w-full bg-slate-800 hover:bg-slate-900 text-white font-extrabold text-xs py-2 rounded-xl transition-all cursor-pointer"
                  >
                    {e1Decoding ? "Descifrando patrones..." : "Analizar con Algoritmo de IA"}
                  </button>

                  {e1DecodedProfile && !e1Decoding && (
                    <div className="bg-white border border-slate-200 rounded-xl p-4 space-y-3 animate-fade-in text-xs font-semibold">
                      <div className="border-b pb-2">
                        <span className="text-[10px] font-bold text-violet-600 block uppercase">Arquetipo Inferido por el Algoritmo:</span>
                        <span className="text-sm font-black text-slate-800">{e1DecodedProfile.archetype}</span>
                        <p className="text-slate-600 font-medium mt-1">{e1DecodedProfile.description}</p>
                      </div>
                      <div>
                        <span className="text-[10px] font-bold text-amber-600 block uppercase">Anunciantes de marcas interesadas en ti:</span>
                        <div className="flex flex-wrap gap-1.5 mt-1.5">
                          {e1DecodedProfile.advertisers.map((adv: string) => (
                            <span key={adv} className="bg-amber-50 text-amber-800 px-2.5 py-1 rounded-lg border border-amber-100">
                              🎯 {adv}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Foro del Campus CTC Invitation */}
            <div className="bg-gradient-to-r from-violet-50 to-indigo-50 border border-violet-150 p-5 rounded-2xl mt-8 flex items-start gap-4">
              <div className="bg-violet-100 text-violet-700 p-2.5 rounded-xl shrink-0 flex items-center justify-center">
                <Compass className="w-5 h-5 text-violet-600 animate-bounce" style={{ animationDuration: '4s' }} />
              </div>
              <div className="space-y-1">
                <h4 className="text-sm font-black text-slate-900 font-display">
                  ¿Terminaste?
                </h4>
                <p className="text-xs text-slate-600 leading-relaxed font-semibold">
                  Comparte tu resultado en el <span className="text-violet-700 font-extrabold">Foro del Campus CTC</span> para que tu profe y tus compañeros puedan verlo.
                </p>
              </div>
            </div>

          </div>

          {/* Autoevaluación de la Práctica */}
          <div className="mt-10 pt-8 border-t border-slate-150">
            <h3 className="text-base font-extrabold text-slate-800 mb-1 flex items-center gap-2">
              <span className="flex items-center justify-center w-5.5 h-5.5 rounded-full bg-emerald-100 text-emerald-700 text-xs font-bold">
                ✓
              </span>
              Autoevaluación de la Práctica
            </h3>
            
            <p className="text-[10px] text-slate-400 font-bold mb-3">
              Úsalo para revisar si completaste la actividad — no se guarda en ningún lado.
            </p>
            
            <p className="text-xs text-slate-500 mb-4 font-semibold">
              Marca con honestidad si cumpliste con los criterios clave de la actividad de práctica:
            </p>

            <div className="grid grid-cols-1 gap-2.5 mb-6">
              {actividad.checklist.map((criterio, idx) => {
                const isCheck = checklistCompletado[idx] || false;
                return (
                  <button
                    key={idx}
                    onClick={() => handleChecklistToggle(idx)}
                    className={`text-left p-3 rounded-xl border flex gap-3 transition-all duration-300 cursor-pointer ${
                      isCheck
                        ? "bg-emerald-50/50 border-emerald-300 text-slate-700"
                        : "bg-white border-slate-200 hover:border-emerald-200 text-slate-600 shadow-xs"
                    }`}
                  >
                    <div className="mt-0.5 shrink-0">
                      <div className={`w-5 h-5 rounded-md border flex items-center justify-center transition-all ${
                        isCheck
                          ? "bg-emerald-600 border-emerald-600 text-white"
                          : "bg-white border-slate-300 text-slate-400"
                      }`}>
                        {isCheck && <Check className="w-3 h-3 stroke-[3]" />}
                      </div>
                    </div>
                    <span className="text-xs leading-tight font-semibold">
                      {criterio}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Complete Activity Action Panel */}
            <div className="bg-slate-50 p-6 rounded-2xl border border-slate-200 flex flex-col md:flex-row items-center justify-between gap-6">
              <div className="flex items-start gap-3">
                <div className={`p-2 rounded-xl shrink-0 ${isReadyToComplete ? "bg-emerald-100 text-emerald-700" : "bg-slate-200 text-slate-500"}`}>
                  <CheckCircle2 className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-xs font-extrabold text-slate-800 uppercase tracking-wider">
                    {isReadyToComplete ? "¡Todo listo para guardar!" : "Progreso de Práctica"}
                  </h4>
                  <p className="text-xs text-slate-500 mt-1 font-semibold leading-relaxed">
                    {isReadyToComplete 
                      ? "Has finalizado los pasos de práctica. Presiona completar para guardar tu logro."
                      : "Marca los pasos sugeridos y completa el checklist para finalizar."
                    }
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap gap-2.5 w-full md:w-auto shrink-0 justify-end">
                <button
                  onClick={handleReset}
                  className="px-4 py-2.5 rounded-xl text-xs font-bold border border-slate-200 bg-white hover:bg-slate-50 text-slate-600 flex items-center gap-1.5 focus:outline-hidden transition-all shrink-0 cursor-pointer"
                  title="Reiniciar respuestas"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Reiniciar</span>
                </button>

                <button
                  onClick={handleCompleteActivity}
                  id="btn-descargar-entregable"
                  className={`w-full sm:w-auto px-6 py-2.5 rounded-xl text-xs font-extrabold flex items-center justify-center gap-2 shadow-sm transition-all cursor-pointer focus:outline-hidden ${
                    isReadyToComplete
                      ? "bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-700 hover:to-indigo-700 text-white shadow-md hover:shadow-lg hover:scale-[1.02]"
                      : "bg-slate-800 hover:bg-slate-900 text-white"
                  }`}
                >
                  <CheckCircle2 className="w-4 h-4" />
                  <span>¡Marcar Práctica Completada!</span>
                </button>
              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}
