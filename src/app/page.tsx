'use client';

import { motion } from 'framer-motion';
import { 
  Code2, 
  Rocket, 
  Users, 
  Trophy, 
  Zap, 
  Star,
  Target,
  Play
} from 'lucide-react';
import { useState, useEffect, useRef } from 'react';
import Testimonials from '@/components/Testimonials';
import Projects from '@/components/Projects';
import Footer from '@/components/Footer';

export default function Home() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [showPlayButton, setShowPlayButton] = useState(false);
  const [videoLoaded, setVideoLoaded] = useState(false);
  const iframeRef = useRef<HTMLIFrameElement>(null);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  // Detectar se o autoplay foi bloqueado
  useEffect(() => {
    const timer = setTimeout(() => {
      if (!videoLoaded) {
        setShowPlayButton(true);
      }
    }, 3000); // Espera 3 segundos para ver se o vídeo carregou

    return () => clearTimeout(timer);
  }, [videoLoaded]);

  const handlePlayVideo = () => {
    setShowPlayButton(false);
    // Recarrega o iframe com interação do usuário
    if (iframeRef.current) {
      const currentSrc = iframeRef.current.src;
      iframeRef.current.src = currentSrc;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900 overflow-hidden">
      {/* Background Effects */}
      <div className="fixed inset-0 pointer-events-none">
        <div 
          className="absolute w-96 h-96 bg-purple-500/20 rounded-full blur-3xl"
          style={{
            left: mousePosition.x - 192,
            top: mousePosition.y - 192,
            transition: 'all 0.3s ease',
          }}
        />
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-blue-500/10 rounded-full blur-2xl animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-pink-500/10 rounded-full blur-2xl animate-bounce" />
      </div>

      {/* Navigation */}
      <nav className="relative z-10 p-6">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex items-center space-x-2"
          >
            <div className="text-3xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
              💻 Marcelo.dev
            </div>
          </motion.div>
          
          <motion.button
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-6 py-3 rounded-full font-semibold hover:from-purple-700 hover:to-pink-700 transition-all duration-300"
          >
            Contato 📧
          </motion.button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative z-10 max-w-7xl mx-auto px-6 py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-8"
          >
            <div className="space-y-4">
              <motion.h1 
                className="text-6xl lg:text-7xl font-bold text-white leading-tight"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
              >
                Marcelo Barbosa
                <span className="block text-transparent bg-gradient-to-r from-purple-400 via-pink-400 to-yellow-400 bg-clip-text">
                  MUITO LOUCO! 🤯
                </span>
              </motion.h1>
              
              <motion.p 
                className="text-xl text-gray-300 leading-relaxed"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
              >
                <span className="text-purple-400 font-bold">Desenvolvedor de Software</span> em formação, 
                <span className="text-pink-400 font-bold"> apaixonado por tecnologia</span> e sempre em busca de novos desafios! 
                <br />
                Transformando <span className="text-yellow-400 font-bold">café em código</span> e criando soluções que fazem a diferença! ☕💻✨
              </motion.p>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="flex flex-wrap gap-4"
            >
              <button className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-8 py-4 rounded-full font-bold text-lg hover:from-purple-700 hover:to-pink-700 transition-all duration-300 transform hover:scale-105 shadow-lg">
                VER MEUS PROJETOS! 💻
              </button>
              
              <button className="border-2 border-purple-400 text-purple-400 px-8 py-4 rounded-full font-bold text-lg hover:bg-purple-400 hover:text-white transition-all duration-300 transform hover:scale-105">
                Vamos Conversar? 💬
              </button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 }}
              className="flex items-center space-x-6 text-gray-300"
            >
              <div className="flex items-center space-x-2">
                <Star className="text-yellow-400 fill-current" />
                <span>Estudante ADS 📚</span>
              </div>
              <div className="flex items-center space-x-2">
                <Users className="text-purple-400" />
                <span>Sempre aprendendo 🚀</span>
              </div>
            </motion.div>
          </motion.div>

          {/* Banguela Dancing Section */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="relative"
          >
            <div className="relative bg-gradient-to-br from-purple-600/20 to-pink-600/20 backdrop-blur-sm rounded-3xl p-8 border border-purple-500/30">
              {/* Video placeholder - você pode substituir pelo iframe do YouTube */}
              <div className="relative aspect-video bg-black rounded-2xl overflow-hidden">
                <iframe
                  ref={iframeRef}
                  src="https://www.youtube.com/embed/4xnsmyI5KMQ?autoplay=1&mute=0&loop=1&playlist=4xnsmyI5KMQ&controls=0&showinfo=0&rel=0&modestbranding=1"
                  title="BeroLab Video"
                  className="w-full h-full"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  onLoad={() => setVideoLoaded(true)}
                />
                
                {/* Botão de Play quando autoplay é bloqueado */}
                {showPlayButton && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="absolute inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-10"
                  >
                    <div className="text-center space-y-4">
                      {/* Botão de Play Principal */}
                      <motion.button
                        onClick={handlePlayVideo}
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.95 }}
                        className="relative bg-gradient-to-r from-purple-600 to-pink-600 text-white p-8 rounded-full shadow-2xl hover:from-purple-700 hover:to-pink-700 transition-all duration-300"
                        style={{
                          boxShadow: '0 0 30px rgba(147, 51, 234, 0.5)'
                        }}
                      >
                        {/* Anel pulsante */}
                        <motion.div
                          animate={{ 
                            scale: [1, 1.2, 1],
                            opacity: [0.5, 0, 0.5]
                          }}
                          transition={{ 
                            duration: 2, 
                            repeat: Infinity,
                            ease: "easeInOut"
                          }}
                          className="absolute inset-0 bg-purple-400 rounded-full"
                        />
                        
                        <Play className="w-12 h-12 ml-1" fill="currentColor" />
                      </motion.button>
                      
                      {/* Texto explicativo */}
                      <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.3 }}
                        className="text-white text-center space-y-2"
                      >
                        <div className="font-bold text-xl">🎵 Clique para ouvir a vibe!</div>
                        <div className="text-sm opacity-90 bg-yellow-500/20 px-4 py-2 rounded-full border border-yellow-500/30">
                          ⚠️ Seu navegador bloqueou o autoplay
                        </div>
                        <div className="text-xs opacity-75">
                          (É só clicar no play que vai funcionar! 😉)
                        </div>
                      </motion.div>
                    </div>
                  </motion.div>
                )}
                
                {/* Overlay com texto divertido */}
                <div className="absolute bottom-4 left-4 bg-black/70 text-white px-4 py-2 rounded-full text-sm font-bold">
                  Eu quando o código funciona na primeira tentativa 💃🔥
                </div>
              </div>
              
              {/* Floating emojis */}
              <motion.div
                animate={{ 
                  y: [-10, 10, -10],
                  rotate: [0, 5, -5, 0]
                }}
                transition={{ 
                  duration: 3,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
                className="absolute -top-4 -right-4 text-4xl"
              >
                🔥
              </motion.div>
              
              <motion.div
                animate={{ 
                  y: [10, -10, 10],
                  rotate: [0, -5, 5, 0]
                }}
                transition={{ 
                  duration: 2.5,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: 0.5
                }}
                className="absolute -bottom-4 -left-4 text-4xl"
              >
                💻
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="relative z-10 max-w-7xl mx-auto px-6 py-20">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl font-bold text-white mb-6">
            Por que eu sou <span className="text-purple-400">DIFERENTE</span>? 🌟
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Não sou apenas mais um desenvolvedor. Sou alguém que 
            <span className="text-pink-400 font-bold"> transforma problemas em soluções</span> e está sempre em busca de aprender algo novo!
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <FeatureCard key={index} feature={feature} index={index} />
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative z-10 max-w-7xl mx-auto px-6 py-20">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-gradient-to-r from-purple-600/20 to-pink-600/20 backdrop-blur-sm rounded-3xl p-12 border border-purple-500/30 text-center"
        >
          <h2 className="text-4xl font-bold text-white mb-6">
            Vamos <span className="text-yellow-400">CONSTRUIR ALGO INCRÍVEL</span> juntos? 🤝
          </h2>
          <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
            Está procurando um desenvolvedor dedicado e sempre disposto a aprender? Vamos conversar sobre seu próximo projeto!
          </p>
          
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-12 py-6 rounded-full font-bold text-xl hover:from-purple-700 hover:to-pink-700 transition-all duration-300 shadow-2xl"
          >
            VAMOS CONVERSAR! 💬
          </motion.button>
          
          <div className="mt-6 text-gray-400">
            <p>💻 Desenvolvedor em formação</p>
            <p>🚀 Sempre em busca de novos desafios</p>
          </div>
        </motion.div>
      </section>

      {/* Projects Section */}
      <Projects />

      {/* Testimonials Section */}
      <Testimonials />

      {/* Footer */}
      <Footer />
    </div>
  );
}

const features = [
  {
    icon: Code2,
    title: "Desenvolvimento Full Stack 💻",
    description: "Domínio em C#, HTML, CSS, JavaScript e sempre explorando novas tecnologias para criar soluções completas.",
    emoji: "🔨"
  },
  {
    icon: Rocket,
    title: "Design Patterns Expert 🏗️",
    description: "Conhecimento sólido em padrões como Strategy, Facade e outros, criando código limpo e escalável.",
    emoji: "⚙️"
  },
  {
    icon: Users,
    title: "Colaboração e Git 🤝",
    description: "Experiência com controle de versão, trabalho em equipe e boas práticas de desenvolvimento colaborativo.",
    emoji: "🔄"
  },
  {
    icon: Trophy,
    title: "Sempre Aprendendo 📚",
    description: "Estudante de ADS com fome de conhecimento, sempre buscando novos desafios e tecnologias.",
    emoji: "🎯"
  },
  {
    icon: Zap,
    title: "Resolução de Problemas ⚡",
    description: "Capacidade de analisar problemas complexos e criar soluções eficientes e inovadoras.",
    emoji: "🧠"
  },
  {
    icon: Target,
    title: "Projetos Reais 🎯",
    description: "Do conceito à implementação, transformo ideias em aplicações funcionais que fazem a diferença.",
    emoji: "💡"
  }
];

interface Feature {
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  description: string;
  emoji: string;
}

function FeatureCard({ feature, index }: { feature: Feature, index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1 }}
      whileHover={{ scale: 1.05, rotateY: 5 }}
      className="bg-gradient-to-br from-purple-600/10 to-pink-600/10 backdrop-blur-sm rounded-2xl p-8 border border-purple-500/20 hover:border-purple-400/40 transition-all duration-300"
    >
      <div className="text-center space-y-4">
        <div className="text-6xl mb-4">{feature.emoji}</div>
        <feature.icon className="w-12 h-12 text-purple-400 mx-auto" />
        <h3 className="text-xl font-bold text-white">{feature.title}</h3>
        <p className="text-gray-300 leading-relaxed">{feature.description}</p>
      </div>
    </motion.div>
  );
}