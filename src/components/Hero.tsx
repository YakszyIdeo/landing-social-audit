import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Facebook, ArrowRight, Link as LinkIcon, Sparkles, Loader2, CheckCircle2, Mail } from 'lucide-react';
import './Hero.css';

type AuditStatus = 'idle' | 'analyzing' | 'ready' | 'sent';

const ANALYSIS_STEPS = [
  "Łączenie z profilem...",
  "Pobieranie ostatnich postów...",
  "Analiza wskaźników zaangażowania...",
  "Generowanie wstępnego raportu..."
];

export const Hero = () => {
  const [link, setLink] = useState('');
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<AuditStatus>('idle');
  const [analysisStep, setAnalysisStep] = useState(0);

  useEffect(() => {
    if (status === 'analyzing') {
      const interval = setInterval(() => {
        setAnalysisStep((prev) => {
          if (prev >= ANALYSIS_STEPS.length - 1) {
            clearInterval(interval);
            setTimeout(() => setStatus('ready'), 800);
            return prev;
          }
          return prev + 1;
        });
      }, 1500);
      return () => clearInterval(interval);
    }
  }, [status]);

  const handleAnalyze = () => {
    if (link && link.includes('facebook.com')) {
      setStatus('analyzing');
      setAnalysisStep(0);
    } else {
      // Simple validation feedback could go here
      alert("Proszę podać poprawny link do Facebooka");
    }
  };

  const handleSendEmail = () => {
    if (email && email.includes('@')) {
      // Simulate API call
      setTimeout(() => {
        setStatus('sent');
        console.log('Sending audit to:', email, 'for profile:', link);
      }, 1000);
    }
  };

  return (
    <div className="hero-container">
      <div className="bg-glow" />
      
      {/* Floating Icons Background */}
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

      <div className="hero-content">
        <AnimatePresence mode="wait">
          {status === 'idle' && (
            <motion.div
              key="idle"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5 }}
            >
              <span className="hero-badge">
                <Sparkles size={14} style={{ display: 'inline', marginRight: '8px' }} />
                AI-Powered Analysis
              </span>
              <h1 className="hero-title">
                <span className="text-gradient">Zoptymalizuj swój</span><br />
                <span className="text-highlight">Facebook Profile</span>
              </h1>
              <p className="hero-subtitle">
                Otrzymaj profesjonalny audyt swojego konta w 30 sekund. 
                <br />Zwiększ zasięgi i zaangażowanie dzięki sztucznej inteligencji.
              </p>
              
              <div className="audit-input-wrapper">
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
                    onKeyDown={(e) => e.key === 'Enter' && handleAnalyze()}
                  />
                  <button className="audit-button" onClick={handleAnalyze}>
                    Analizuj
                    <ArrowRight size={18} />
                  </button>
                </div>
              </div>
            </motion.div>
          )}

          {status === 'analyzing' && (
            <motion.div
              key="analyzing"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.1 }}
              className="analyzing-container"
            >
              <div className="loader-ring">
                <Loader2 size={64} className="animate-spin text-primary" />
              </div>
              <h2 className="text-2xl font-bold mt-6 mb-2">Trwa analiza profilu...</h2>
              <motion.p
                key={analysisStep}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-muted"
              >
                {ANALYSIS_STEPS[analysisStep]}
              </motion.p>
            </motion.div>
          )}

          {status === 'ready' && (
            <motion.div
              key="ready"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="success-container"
            >
              <div className="success-icon-wrapper mb-6">
                <CheckCircle2 size={64} className="text-green-400" />
              </div>
              <h2 className="hero-title" style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>
                Audyt jest <span className="text-highlight">gotowy!</span>
              </h2>
              <p className="hero-subtitle mb-8">
                Znaleźliśmy 12 obszarów do optymalizacji. <br/>
                Wpisz swój e-mail, aby odebrać pełny raport PDF.
              </p>

              <div className="audit-input-wrapper">
                <div className="audit-input-container">
                  <div className="input-icon">
                    <Mail size={20} />
                  </div>
                  <input 
                    type="email" 
                    className="audit-input" 
                    placeholder="Twój adres e-mail..." 
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && handleSendEmail()}
                  />
                  <button className="audit-button" onClick={handleSendEmail}>
                    Odbierz audyt
                    <ArrowRight size={18} />
                  </button>
                </div>
              </div>
            </motion.div>
          )}

          {status === 'sent' && (
            <motion.div
              key="sent"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center"
            >
              <div className="success-icon-wrapper mb-6 mx-auto">
                <CheckCircle2 size={80} className="text-primary" />
              </div>
              <h2 className="text-3xl font-bold mb-4">Wysłano pomyślnie!</h2>
              <p className="text-muted text-lg">
                Sprawdź swoją skrzynkę odbiorczą ({email}).<br/>
                Twój audyt powinien dotrzeć w ciągu minuty.
              </p>
              <button 
                className="mt-8 text-sm text-muted hover:text-white transition-colors"
                onClick={() => {
                  setStatus('idle');
                  setLink('');
                  setEmail('');
                }}
              >
                Analizuj kolejny profil
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};
