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
              ⚗️ BeroLab
            </div>
          </motion.div>
          
          <motion.button
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-6 py-3 rounded-full font-semibold hover:from-purple-700 hover:to-pink-700 transition-all duration-300"
          >
            Entrar na Lab 🚀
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
                BeroLab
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
                O laboratório onde os <span className="text-purple-400 font-bold">criadores digitais</span> mais 
                <span className="text-pink-400 font-bold"> criativos </span>do Brasil se encontram! 
                <br />
                Transforme ideias malucas em <span className="text-yellow-400 font-bold">projetos épicos</span> que todo mundo vai querer usar! 🚀💡
              </motion.p>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="flex flex-wrap gap-4"
            >
              <button className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-8 py-4 rounded-full font-bold text-lg hover:from-purple-700 hover:to-pink-700 transition-all duration-300 transform hover:scale-105 shadow-lg">
                QUERO CRIAR ALGO ÉPICO! 🎨
              </button>
              
              <button className="border-2 border-purple-400 text-purple-400 px-8 py-4 rounded-full font-bold text-lg hover:bg-purple-400 hover:text-white transition-all duration-300 transform hover:scale-105">
                Como Funciona a Magia? ✨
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
                <span>Avaliação 5.0 ⭐</span>
              </div>
              <div className="flex items-center space-x-2">
                <Users className="text-purple-400" />
                <span>Comunidade ativa 🎯</span>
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
                  Vibe da BeroLab 🔥✨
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
            Por que a BeroLab é <span className="text-purple-400">REVOLUCIONÁRIA</span>? 🌟
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Não é só mais um lugar comum para aprender. É um universo completo onde você vai 
            <span className="text-pink-400 font-bold"> descobrir seu potencial criativo</span> e transformar ideias em realidade!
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
            Pronto para <span className="text-yellow-400">CRIAR HISTÓRIA</span> no mundo digital? 🌟
          </h2>
          <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
            Faça parte de uma comunidade incrível de criadores que estão transformando o futuro da tecnologia!
          </p>
          
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-12 py-6 rounded-full font-bold text-xl hover:from-purple-700 hover:to-pink-700 transition-all duration-300 shadow-2xl"
          >
            QUERO FAZER PARTE! 🎨
          </motion.button>
          
          <div className="mt-6 text-gray-400">
            <p>🎯 Comunidade exclusiva de criadores</p>
            <p>✨ Experiência única de aprendizado</p>
          </div>
        </motion.div>
      </section>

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
    title: "Criação na Prática! 💻",
    description: "Nada de teoria sem fim! Aqui você bota a mão na massa desde o primeiro dia e constrói projetos incríveis.",
    emoji: "🔨"
  },
  {
    icon: Rocket,
    title: "Desafios Épicos 🏃‍♂️",
    description: "Sprints intensivos onde você vai do zero ao lançamento em tempo recorde. Prepare-se para surpreender!",
    emoji: "💫"
  },
  {
    icon: Users,
    title: "Conexões Genuínas 🤝",
    description: "Encontre pessoas que vibram na mesma frequência! Forme parcerias incríveis e crie projetos juntos.",
    emoji: "💕"
  },
  {
    icon: Trophy,
    title: "Sistema de Conquistas 🎮",
    description: "Cada avanço é comemorado! Desbloqueie níveis, ganhe reconhecimento e abra portas para oportunidades únicas.",
    emoji: "🏆"
  },
  {
    icon: Zap,
    title: "Aprendizado Acelerado ⚡",
    description: "Metodologia focada em resultados reais. Você aprende fazendo e vê sua evolução acontecer na velocidade da luz!",
    emoji: "🚀"
  },
  {
    icon: Target,
    title: "Ideias que Viram Realidade 🎯",
    description: "Transforme seus pensamentos em projetos concretos com feedback real da comunidade e mentoria especializada.",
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