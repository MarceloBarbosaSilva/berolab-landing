'use client';

import { motion } from 'framer-motion';
import { Github, ExternalLink, Code2 } from 'lucide-react';

const projects = [
  {
    title: "Design Patterns em C#",
    description: "Implementação de diversos padrões de design incluindo Strategy, Facade e outros. Demonstrando conhecimento sólido em arquitetura de software.",
    tech: ["C#", ".NET", "Design Patterns"],
    github: "https://github.com/MarceloBarbosaSilva/DesignPatternStrategy",
    type: "Backend",
    emoji: "🏗️",
    status: "Completo"
  },
  {
    title: "Sistema de SCM",
    description: "Sistema de gerenciamento desenvolvido com foco em boas práticas e organização de código.",
    tech: ["HTML", "CSS", "JavaScript"],
    github: "https://github.com/MarceloBarbosaSilva/scm",
    type: "Frontend",
    emoji: "🌐",
    status: "Em desenvolvimento"
  },
  {
    title: "Projetos Acadêmicos",
    description: "Diversos projetos desenvolvidos durante o curso de ADS, explorando diferentes tecnologias e conceitos.",
    tech: ["C#", "HTML", "CSS", "Git"],
    github: "https://github.com/MarceloBarbosaSilva",
    type: "Educacional",
    emoji: "📚",
    status: "Contínuo"
  }
];

export default function Projects() {
  return (
    <section className="relative z-10 max-w-7xl mx-auto px-6 py-20">
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mb-16"
      >
        <h2 className="text-5xl font-bold text-white mb-6">
          Meus <span className="text-purple-400">PROJETOS</span> 🚀
        </h2>
        <p className="text-xl text-gray-300 max-w-3xl mx-auto">
          Alguns dos projetos que desenvolvi durante minha jornada como desenvolvedor. 
          Cada um representa um aprendizado e um passo na minha evolução!
        </p>
      </motion.div>

      <div className="grid md:grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-8">
        {projects.map((project, index) => (
          <ProjectCard key={index} project={project} index={index} />
        ))}
      </div>

      {/* GitHub CTA */}
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="mt-16 text-center"
      >
        <motion.a
          href="https://github.com/MarceloBarbosaSilva"
          target="_blank"
          rel="noopener noreferrer"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="inline-flex items-center space-x-3 bg-gradient-to-r from-gray-800 to-gray-900 text-white px-8 py-4 rounded-full font-bold text-lg hover:from-gray-700 hover:to-gray-800 transition-all duration-300 shadow-2xl border border-gray-600"
        >
          <Github className="w-6 h-6" />
          <span>Ver todos no GitHub</span>
          <ExternalLink className="w-5 h-5" />
        </motion.a>
      </motion.div>
    </section>
  );
}

interface Project {
  title: string;
  description: string;
  tech: string[];
  github: string;
  type: string;
  emoji: string;
  status: string;
}

function ProjectCard({ project, index }: { project: Project, index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.2 }}
      whileHover={{ scale: 1.02, y: -5 }}
      className="bg-gradient-to-br from-purple-600/10 to-pink-600/10 backdrop-blur-sm rounded-2xl p-8 border border-purple-500/20 hover:border-purple-400/40 transition-all duration-300 h-full flex flex-col"
    >
      <div className="flex items-start justify-between mb-4">
        <div className="text-4xl">{project.emoji}</div>
        <div className="flex items-center space-x-2">
          <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
            project.status === 'Completo' 
              ? 'bg-green-500/20 text-green-400 border border-green-500/30'
              : project.status === 'Em desenvolvimento'
              ? 'bg-yellow-500/20 text-yellow-400 border border-yellow-500/30'
              : 'bg-blue-500/20 text-blue-400 border border-blue-500/30'
          }`}>
            {project.status}
          </span>
        </div>
      </div>

      <div className="flex-grow space-y-4">
        <div>
          <h3 className="text-xl font-bold text-white mb-2">{project.title}</h3>
          <span className="text-sm text-purple-400 font-medium">{project.type}</span>
        </div>
        
        <p className="text-gray-300 leading-relaxed text-sm">
          {project.description}
        </p>

        <div className="flex flex-wrap gap-2">
          {project.tech.map((tech, techIndex) => (
            <span
              key={techIndex}
              className="px-3 py-1 bg-purple-500/20 text-purple-300 rounded-full text-xs font-medium border border-purple-500/30"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>

      <div className="mt-6 flex space-x-3">
        <motion.a
          href={project.github}
          target="_blank"
          rel="noopener noreferrer"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="flex items-center space-x-2 bg-gray-800 hover:bg-gray-700 text-white px-4 py-2 rounded-lg transition-colors duration-300 text-sm font-medium flex-1 justify-center"
        >
          <Github className="w-4 h-4" />
          <span>Código</span>
        </motion.a>
        
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="flex items-center space-x-2 bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 rounded-lg transition-colors duration-300 text-sm font-medium"
        >
          <Code2 className="w-4 h-4" />
          <span>Detalhes</span>
        </motion.button>
      </div>
    </motion.div>
  );
}
