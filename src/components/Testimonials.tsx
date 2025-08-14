'use client';

import { motion } from 'framer-motion';
import { Star, Quote } from 'lucide-react';

const testimonials = [
  {
    name: "Prof. Anderson Silva",
    role: "Professor de Programação Orientada a Objetos",
    content: "Marcelo demonstra excelente compreensão dos conceitos de programação e sempre busca implementar as melhores práticas em seus projetos. Destaque especial para seu domínio em Design Patterns! 🎓",
    avatar: "👨‍🏫",
    rating: 5
  },
  {
    name: "Julia Santos",
    role: "Colega de curso - ADS",
    content: "Sempre que tenho dúvidas em programação, o Marcelo é uma das primeiras pessoas que procuro. Ele tem uma didática incrível para explicar conceitos complexos de forma simples! 🤝",
    avatar: "👩‍💻",
    rating: 5
  },
  {
    name: "Ricardo Oliveira",
    role: "Líder de Projeto Acadêmico",
    content: "Trabalhei com o Marcelo em diversos projetos e sempre me impressiono com sua dedicação e capacidade de resolver problemas. Além disso, é uma pessoa super colaborativa! 🚀",
    avatar: "👨‍💼",
    rating: 5
  },
  {
    name: "Ana Costa",
    role: "Coordenadora do Curso ADS",
    content: "O Marcelo é um exemplo de aluno dedicado e proativo. Sempre participativo nas aulas e com uma sede de conhecimento admirável. Certeza que será um excelente profissional! ⭐",
    avatar: "👩‍🎓",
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
          O que <span className="text-purple-400">Colegas</span> falam sobre mim? 💬
        </h2>
        <p className="text-xl text-gray-300 max-w-3xl mx-auto">
          Feedback de professores, colegas de curso e pessoas com quem já trabalhei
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
        <StatCard number="18+" label="Repositórios no GitHub" emoji="📁" />
        <StatCard number="3+" label="Linguagens Dominadas" emoji="💻" />
        <StatCard number="100%" label="Dedicação aos Estudos" emoji="📚" />
        <StatCard number="∞" label="Vontade de Aprender" emoji="🚀" />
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
