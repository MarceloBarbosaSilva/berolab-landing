'use client';

import { motion } from 'framer-motion';
import { 
  Instagram, 
  Twitter, 
  Youtube, 
  Github, 
  Linkedin,
  Mail,
  Heart
} from 'lucide-react';

export default function Footer() {
  return (
    <footer className="relative z-10 bg-black/50 backdrop-blur-sm border-t border-purple-500/20">
      <div className="max-w-7xl mx-auto px-6 py-16">
        {/* Main Footer Content */}
        <div className="grid md:grid-cols-4 gap-12 mb-12">
          {/* Brand Section */}
          <div className="space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="flex items-center space-x-2"
            >
              <div className="text-3xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                ⚗️ BeroLab
              </div>
            </motion.div>
            
            <p className="text-gray-400 text-sm leading-relaxed">
              O laboratório de criatividade digital do Brasil. 
              Conectando mentes criativas e transformando ideias em realidade desde 2024! 🚀
            </p>

            <div className="flex space-x-4">
              {socialLinks.map((social, index) => (
                <motion.a
                  key={index}
                  href={social.url}
                  whileHover={{ scale: 1.2, rotate: 5 }}
                  whileTap={{ scale: 0.9 }}
                  className="w-10 h-10 bg-gradient-to-r from-purple-600/20 to-pink-600/20 rounded-full flex items-center justify-center border border-purple-500/30 hover:border-purple-400/50 transition-all duration-300"
                >
                  <social.icon className="w-5 h-5 text-purple-400" />
                </motion.a>
              ))}
            </div>
          </div>

          {/* Product Links */}
          <div className="space-y-6">
            <h3 className="text-white font-bold text-lg">Produto 🛠️</h3>
            <ul className="space-y-3">
              {productLinks.map((link, index) => (
                <motion.li 
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                >
                  <a 
                    href={link.url} 
                    className="text-gray-400 hover:text-purple-400 transition-colors duration-300 text-sm flex items-center space-x-2"
                  >
                    <span>{link.emoji}</span>
                    <span>{link.name}</span>
                  </a>
                </motion.li>
              ))}
            </ul>
          </div>

          {/* Community Links */}
          <div className="space-y-6">
            <h3 className="text-white font-bold text-lg">Comunidade 🤝</h3>
            <ul className="space-y-3">
              {communityLinks.map((link, index) => (
                <motion.li 
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                >
                  <a 
                    href={link.url} 
                    className="text-gray-400 hover:text-purple-400 transition-colors duration-300 text-sm flex items-center space-x-2"
                  >
                    <span>{link.emoji}</span>
                    <span>{link.name}</span>
                  </a>
                </motion.li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div className="space-y-6">
            <h3 className="text-white font-bold text-lg">Stay Updated 📬</h3>
            <p className="text-gray-400 text-sm">
              Receba as melhores dicas de indie hacking direto no seu email!
            </p>
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="space-y-3"
            >
              <input
                type="email"
                placeholder="seu@email.com"
                className="w-full px-4 py-3 bg-purple-900/30 border border-purple-500/30 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-purple-400 transition-colors duration-300"
              />
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full bg-gradient-to-r from-purple-600 to-pink-600 text-white py-3 rounded-lg font-semibold hover:from-purple-700 hover:to-pink-700 transition-all duration-300"
              >
                Assinar 🚀
              </motion.button>
            </motion.div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-purple-500/20 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-gray-400 text-sm flex items-center space-x-2"
            >
              <span>© 2024 BeroLab. Feito com</span>
              <Heart className="w-4 h-4 text-red-400 fill-current" />
              <span>e muito ☕ pelo time de hackers.</span>
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="flex space-x-6 text-sm"
            >
              <a href="#" className="text-gray-400 hover:text-purple-400 transition-colors duration-300">
                Termos de Uso
              </a>
              <a href="#" className="text-gray-400 hover:text-purple-400 transition-colors duration-300">
                Privacidade
              </a>
              <a href="#" className="text-gray-400 hover:text-purple-400 transition-colors duration-300">
                Suporte
              </a>
            </motion.div>
          </div>
        </div>

        {/* Fun Easter Egg */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center mt-8"
        >
          <p className="text-gray-500 text-xs">
            🥚 Easter egg: Konami code ativado? Digite ↑↑↓↓←→←→BA para desbloquear o modo hack! 
          </p>
        </motion.div>
      </div>
    </footer>
  );
}

const socialLinks = [
  { icon: Instagram, url: "#", name: "Instagram" },
  { icon: Twitter, url: "#", name: "Twitter" },
  { icon: Youtube, url: "#", name: "YouTube" },
  { icon: Github, url: "#", name: "GitHub" },
  { icon: Linkedin, url: "#", name: "LinkedIn" }
];

const productLinks = [
  { name: "Plataforma", url: "#", emoji: "🖥️" },
  { name: "Desafios", url: "#", emoji: "🎯" },
  { name: "Conquistas", url: "#", emoji: "🏆" },
  { name: "Projetos", url: "#", emoji: "🚀" },
  { name: "Mentoria", url: "#", emoji: "🧠" }
];

const communityLinks = [
  { name: "Discord", url: "#", emoji: "💬" },
  { name: "Forum", url: "#", emoji: "💭" },
  { name: "Eventos", url: "#", emoji: "🎉" },
  { name: "Blog", url: "#", emoji: "📝" },
  { name: "Podcast", url: "#", emoji: "🎙️" }
];
