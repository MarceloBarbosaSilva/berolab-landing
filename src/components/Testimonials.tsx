'use client';

import { motion } from 'framer-motion';
import { Star, Quote } from 'lucide-react';

const testimonials = [
  {
    name: "Carlos 'PixelMaster' Oliveira",
    role: "Designer que virou desenvolvedor full-stack",
    content: "Nunca imaginei que conseguiria criar meus próprios apps! A BeroLab me mostrou que qualquer um pode aprender e criar coisas incríveis. 🎨",
    avatar: "🎨",
    rating: 5
  },
  {
    name: "Fernanda 'CodeWizard' Almeida",
    role: "Criadora de 5 projetos em 6 meses",
    content: "Aqui eu descobri meu potencial criativo! Cada projeto é uma nova aventura e a comunidade sempre está lá para apoiar. 🧙‍♀️",
    avatar: "🧙‍♀️",
    rating: 5
  },
  {
    name: "Rafael 'TechDreamer' Sousa",
    role: "Fundador de startup de impacto social",
    content: "A BeroLab me conectou com pessoas que pensam como eu. Juntos criamos uma solução que está mudando vidas! 🌱",
    avatar: "🌱",
    rating: 5
  },
  {
    name: "Beatriz 'InnovaQueen' Martins",
    role: "Mentora e líder de equipe",
    content: "Comecei como membra e hoje ajudo outros a realizarem seus sonhos. Ver ideias se transformando em realidade é mágico! ⭐",
    avatar: "⭐",
    rating: 5
  }
];

export default function Testimonials() {
  return (
    <section className="relative z-10 max-w-7xl mx-auto px-6 py-20">
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mb-16"
      >
        <h2 className="text-5xl font-bold text-white mb-6">
          O que os <span className="text-purple-400">Criadores</span> estão dizendo? 💬
        </h2>
        <p className="text-xl text-gray-300 max-w-3xl mx-auto">
          Histórias reais de pessoas que transformaram suas vidas através da criatividade e tecnologia
        </p>
      </motion.div>

      <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-8">
        {testimonials.map((testimonial, index) => (
          <TestimonialCard key={index} testimonial={testimonial} index={index} />
        ))}
      </div>

      {/* Stats Section */}
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-8"
      >
        <StatCard number="1000+" label="Criadores Ativos" emoji="👥" />
        <StatCard number="300+" label="Projetos Lançados" emoji="🚀" />
        <StatCard number="95%" label="Taxa de Satisfação" emoji="⭐" />
        <StatCard number="25+" label="Parcerias Formadas" emoji="🤝" />
      </motion.div>
    </section>
  );
}

interface Testimonial {
  name: string;
  role: string;
  content: string;
  avatar: string;
  rating: number;
}

function TestimonialCard({ testimonial, index }: { testimonial: Testimonial, index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.2 }}
      whileHover={{ scale: 1.02 }}
      className="bg-gradient-to-br from-purple-600/10 to-pink-600/10 backdrop-blur-sm rounded-2xl p-8 border border-purple-500/20 hover:border-purple-400/40 transition-all duration-300"
    >
      <div className="space-y-6">
        {/* Quote Icon */}
        <Quote className="w-8 h-8 text-purple-400" />
        
        {/* Rating */}
        <div className="flex space-x-1">
          {[...Array(testimonial.rating)].map((_, i) => (
            <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
          ))}
        </div>

        {/* Content */}
        <p className="text-gray-300 text-lg leading-relaxed italic">
          &ldquo;{testimonial.content}&rdquo;
        </p>

        {/* Author */}
        <div className="flex items-center space-x-4">
          <div className="text-4xl">{testimonial.avatar}</div>
          <div>
            <h4 className="text-white font-bold text-lg">{testimonial.name}</h4>
            <p className="text-purple-400 text-sm">{testimonial.role}</p>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

function StatCard({ number, label, emoji }: { number: string, label: string, emoji: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      whileHover={{ scale: 1.05 }}
      className="text-center space-y-2"
    >
      <div className="text-4xl mb-2">{emoji}</div>
      <div className="text-3xl font-bold text-white">{number}</div>
      <div className="text-gray-400 text-sm">{label}</div>
    </motion.div>
  );
}
