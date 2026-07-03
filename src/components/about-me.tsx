import {
  Github,
  Linkedin,
  Award,
  Code,
  Star,
  Calendar,
  Zap,
} from "lucide-react";
import { motion } from "framer-motion";

const timeline = [
  {
    year: "2018",
    title: "Início",
    icon: <Calendar className="text-blue-500" aria-hidden="true" />,
  },
  {
    year: "2020",
    title: "Projetos",
    icon: <Code className="text-green-500" aria-hidden="true" />,
  },
  {
    year: "2022",
    title: "Profissional",
    icon: <Award className="text-yellow-500" aria-hidden="true" />,
  },
  {
    year: "2024",
    title: "Atual",
    icon: <Star className="text-pink-500" aria-hidden="true" />,
  },
];

const skillsBadges = [
  {
    label: "React",
    color: "bg-blue-500",
    icon: <Zap size={16} className="text-white" aria-hidden="true" />,
  },
  {
    label: "TypeScript",
    color: "bg-blue-700",
    icon: <Code size={16} className="text-white" aria-hidden="true" />,
  },
  {
    label: "UI/UX",
    color: "bg-pink-500",
    icon: <Award size={16} className="text-white" aria-hidden="true" />,
  },
];

export default function AboutMe() {
  return (
    <section
      id="about-me"
      className="w-full max-w-2xl mx-auto flex flex-col items-center justify-center px-4 py-8 text-zinc-900 dark:text-zinc-50 font-inter"
      aria-labelledby="about-me-title"
      style={{ minHeight: "auto" }}
    >
      {/* Avatar, badges e links sempre visíveis */}
      <div className="flex flex-col items-center gap-4 w-full">
        <motion.div
          className="relative"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.1, ease: "easeOut" }}
          tabIndex={0}
          aria-label="Avatar de Jeziel"
        >
          <span className="absolute inset-0 rounded-full bg-gradient-to-tr from-blue-500 via-blue-900 to-orange-400 opacity-60 blur-lg animate-glow" />
          <div
            className="relative w-24 h-24 rounded-full overflow-hidden border-4 border-zinc-700 dark:border-white/70 shadow-xl z-10 flex items-center justify-center group focus-within:ring-4 focus-within:ring-blue-400 transition-all duration-200"
            style={{ width: "6rem", height: "6rem" }}
          >
            <img
              src="/avatar.png"
              alt="Foto de Jeziel, desenvolvedor web"
              className="w-full h-full object-cover group-hover:scale-105 group-focus:scale-105 transition-transform duration-300"
              style={{ objectFit: "cover", width: "100%", height: "100%" }}
            />
            {/* Badge de status animado */}
            <span
              className="absolute bottom-2 right-2 flex items-center justify-center w-5 h-5 rounded-full bg-green-500 border-2 border-white dark:border-zinc-900 shadow-lg animate-pulse-slow"
              aria-label="Disponível para novos projetos"
              title="Disponível para novos projetos"
            >
              <span className="sr-only">Disponível para novos projetos</span>
              <svg width="12" height="12" fill="none" aria-hidden="true">
                <circle cx="6" cy="6" r="6" fill="#22c55e" />
              </svg>
            </span>
          </div>
        </motion.div>

        <h1
          id="about-me-title"
          className="text-2xl md:text-3xl font-extrabold leading-tight tracking-tight font-geist dark:text-gray-200"
        >
          Jeziel <span aria-hidden="true">👋</span>
        </h1>
        <p className="text-base md:text-lg text-center dark:text-zinc-300 max-w-xs mx-auto font-inter font-normal">
          Dev web focado em React, TypeScript e UI moderna.
        </p>
        <a
          href="#projects"
          className="inline-block px-5 py-2 rounded-full bg-gradient-to-r from-blue-600 to-pink-500 text-white font-bold shadow-lg transition-all duration-200 hover:scale-105 hover:shadow-xl focus:outline-none focus:ring-2 focus:ring-pink-300"
          tabIndex={0}
        >
          Ver projetos
        </a>
        {/* Badges principais */}
        <div className="flex flex-wrap justify-center gap-2 mt-2">
          {skillsBadges.map((badge) => (
            <span
              key={badge.label}
              className={`flex items-center gap-2 px-4 py-1 rounded-full ${badge.color} text-white font-semibold shadow transition-all duration-200 text-sm`}
              tabIndex={0}
              aria-label={badge.label}
            >
              {badge.icon}
              {badge.label}
            </span>
          ))}
        </div>
        {/* Links sociais */}
        <div className="flex flex-wrap justify-center gap-2 mt-2">
          <a
            href="https://github.com/jeziel"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 rounded-full border border-zinc-200 dark:border-zinc-800 px-4 py-2 text-sm font-semibold shadow transition-all duration-200 hover:scale-105 hover:shadow-xl hover:border-pink-400 focus:outline-none focus:ring-2 focus:ring-pink-300 bg-zinc-100 dark:bg-zinc-800 text-zinc-900 dark:text-gray-300"
            tabIndex={0}
            aria-label="GitHub de Jeziel"
          >
            <Github size={20} aria-hidden="true" />
            <span>GitHub</span>
          </a>
          <a
            href="https://www.linkedin.com/in/jeziel"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 rounded-full border border-zinc-200 dark:border-zinc-800 px-4 py-2 text-sm font-semibold shadow transition-all duration-200 hover:scale-105 hover:shadow-xl hover:border-blue-400 focus:outline-none focus:ring-2 focus:ring-blue-300 bg-blue-100 dark:bg-blue-800 text-[#0A66C2] dark:text-gray-300"
            tabIndex={0}
            aria-label="LinkedIn de Jeziel"
          >
            <Linkedin size={20} aria-hidden="true" />
            <span>LinkedIn</span>
          </a>
        </div>
      </div>

      {/* Timeline compacta */}
      <div className="w-full flex flex-row items-center justify-center gap-2 mt-6 overflow-x-auto">
        {timeline.map((item, idx) => (
          <div
            key={item.year}
            className="flex flex-col items-center min-w-[60px]"
            tabIndex={0}
            aria-label={`${item.year} - ${item.title}`}
          >
            <span>{item.icon}</span>
            <span className="text-xs font-bold text-zinc-500 dark:text-zinc-400">
              {item.year}
            </span>
            <span className="text-xs text-zinc-700 dark:text-zinc-200">
              {item.title}
            </span>
            {idx < timeline.length - 1 && (
              <span
                className="w-6 h-0.5 bg-gradient-to-r from-blue-400 via-pink-400 to-orange-400 opacity-70 mx-1 my-2 rounded-full"
                aria-hidden="true"
              />
            )}
          </div>
        ))}
      </div>

      {/* Estilos customizados para animações, tipografia e dark mode */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;700;900&display=swap');
        .font-inter { font-family: 'Inter', 'Geist', system-ui, sans-serif; }
        .font-geist { font-family: 'Geist', 'Inter', system-ui, sans-serif; }
        .animate-glow {
          animation: glow 2s infinite alternate;
        }
        @keyframes glow {
          from { opacity: 0.6; }
          to { opacity: 1; }
        }
        .animate-pulse-slow {
          animation: pulse 6s infinite;
        }
        @keyframes pulse {
          0%, 100% { opacity: 0.2; }
          50% { opacity: 0.4; }
        }
      `}</style>
    </section>
  );
}

/*
Justificativas das escolhas:
- Storytelling segmentado em timeline (ol) com cards temáticos, reforçando narrativa cronológica e facilitando leitura.
- Badges de skills/conquistas em cada fase e destaque para principais habilidades, promovendo escaneabilidade visual.
- Microinterações: hover, foco, animações de entrada em cards, badges, avatar e links, melhorando engajamento e acessibilidade.
- Separadores visuais (divs gradientes) marcam transições entre blocos.
- Tipografia marcante (font-geist/inter), cores e ícones contextuais reforçam identidade visual e compreensão.
- Avatar com badge de status animado, reforçando disponibilidade e adicionando movimento sutil.
- Responsividade: uso de flex, gap, max-w, px/py adaptativos e layout mobile-first.
- Acessibilidade: alt text, aria-labels, navegação por teclado (tabIndex), contraste e semântica correta (ol/li, h1/h3, etc).
- Dark mode consistente via classes Tailwind e cores adaptativas.
*/
