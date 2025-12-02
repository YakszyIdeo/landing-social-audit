import { useState } from 'react';
import { motion } from 'framer-motion';
import { Facebook, ArrowRight, Link as LinkIcon, Sparkles } from 'lucide-react';
import './Hero.css';

export const Hero = () => {
  const [link, setLink] = useState('');

  const handleAnalyze = () => {
    if (link) {
      console.log('Analyzing:', link);
      // Logic for analysis would go here
    }
  };

  return (
    <div className="hero-container">
      {/* Background Elements */}
      <div className="bg-glow" />

      {/* Floating Icons */}
      <motion.div
        animate={{ y: [0, -20, 0], rotate: [0, 5, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
        className="floating-icon"
        style={{ top: '20%', left: '15%', fontSize: '4rem' }}
      >
        <Facebook size={64} />
      </motion.div>

      <motion.div
        animate={{ y: [0, 30, 0], rotate: [0, -10, 0] }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        className="floating-icon"
        style={{ bottom: '20%', right: '15%', fontSize: '5rem' }}
      >
        <Facebook size={80} />
      </motion.div>

      <motion.div
        animate={{ y: [0, -15, 0], opacity: [0.1, 0.3, 0.1] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 2 }}
        className="floating-icon"
        style={{ top: '15%', right: '25%', fontSize: '3rem' }}
      >
        <Facebook size={48} />
      </motion.div>

      {/* Main Content */}
      <div className="hero-content">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <span className="hero-badge">
            <Sparkles size={14} style={{ display: 'inline', marginRight: '8px' }} />
            AI-Powered Analysis
          </span>
        </motion.div>

        <motion.h1
          className="hero-title"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <span className="text-gradient">Zoptymalizuj swój</span><br />
          <span className="text-highlight">Facebook Profile</span>
        </motion.h1>

        <motion.p
          className="hero-subtitle"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          Otrzymaj profesjonalny audyt swojego konta w 30 sekund.
          <br />Zwiększ zasięgi i zaangażowanie dzięki sztucznej inteligencji.
        </motion.p>

        <motion.div
          className="audit-input-wrapper"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.6 }}
        >
          <div className="audit-input-container">
            <div className="input-icon">
              <LinkIcon size={20} />
            </div>
            <input
              type="text"
              className="audit-input"
              placeholder="Wklej link do swojego profilu Facebook..."
              value={link}
              onChange={(e) => setLink(e.target.value)}
            />
            <button className="audit-button" onClick={handleAnalyze}>
              Analizuj
              <ArrowRight size={18} />
            </button>
          </div>
        </motion.div>
      </div>
    </div>
  );
};
