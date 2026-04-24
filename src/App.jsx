import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import './index.css';

const globalStyles = `
@import url('https://fonts.googleapis.com/css2?family=Nunito:wght@300;400;600;700&family=Playfair+Display:ital,wght@0,400;0,600;0,700;1,400&display=swap');

body {
  font-family: 'Nunito', sans-serif;
  background: #fdfbf7;
  background-attachment: fixed;
  margin: 0;
  overflow-x: hidden;
  color: #2d2a26;
}

.font-playfair {
  font-family: 'Playfair Display', serif;
}

.scrollbar-hide::-webkit-scrollbar { display: none; }
.scrollbar-hide { -ms-overflow-style: none; scrollbar-width: none; }
`;

const LEO_LETTER = `Mi sami,

En este Día del Lector, quiero decirte que eres mi historia favorita. el libro que cada dia me levanto ansioso por leer y saber que pasará en el siguiente capitulo. Me has enseñado que el amor, al igual que los buenos libros, es una aventura que se disfruta segundo a segundo.

Gracias por dejarme escribir contigo nuestro propio cuento, uno donde cada capítulo a tu lado es siempre mejor que el anterior. Eres la magia de mis días y la heroína de mis historias.

Te amo mucho demasiado infinito,
-Leo`;

const RAFAEL_LETTER = `Mi querida hija Samantha,

 Ver cómo esa pasion por los libros te ha transformado en la niña brillante, inteligente y capaz que eres hoy, me llena de un orgullo inmenso. Los libros te han dado herramientas, pero es tu inteligencia y dedicación lo que te hace volar tan alto.

Disfruta mucho tu vida y cada libro nuevo que comiences. Sigue esforzándote y tomando decisiones con la valentía y el buen corazón que siempre te han caracterizado. Me siento muy orgulloso de ti, y quiero que recuerdes que tu papá siempre estará aquí para apoyarte en todo lo que te propongas.

Con todo cariño,
-Tu papá, Rafael`;

export default function DiaDelLectorGift() {
  const [screen, setScreen] = useState('intro');

  return (
    <div className="min-h-screen relative font-sans selection:bg-[#e6dac3] selection:text-[#2d2a26]">
      <style>{globalStyles}</style>

      {/* Soft Elegant Background */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden bg-[#fdfbf7]">
        <motion.div
          className="absolute top-[-20%] left-[-10%] w-[50vw] h-[50vw] rounded-full bg-[#f4ece1]/40 blur-[120px]"
          animate={{ x: [0, 30, 0], y: [0, 20, 0] }}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute bottom-[-20%] right-[-10%] w-[60vw] h-[60vw] rounded-full bg-[#fae8d4]/30 blur-[150px]"
          animate={{ x: [0, -30, 0], y: [0, -20, 0] }}
          transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
        />
      </div>

      <AnimatePresence mode="wait">
        {screen === 'intro' && (
          <IntroScreen key="intro" onNext={() => setScreen('selection')} />
        )}
        {screen === 'selection' && (
          <SelectionScreen key="selection" onSelect={(id) => setScreen(`letter-${id}`)} onBack={() => setScreen('intro')} />
        )}
        {screen === 'letter-leo' && (
          <LetterPage key="letter-leo" content={LEO_LETTER} onBack={() => setScreen('selection')} />
        )}
        {screen === 'letter-rafael' && (
          <LetterPage key="letter-rafael" content={RAFAEL_LETTER} onBack={() => setScreen('selection')} />
        )}
      </AnimatePresence>
    </div>
  );
}

function IntroScreen({ onNext }) {
  const [showButton, setShowButton] = useState(false);
  const titleWords = "Feliz Día del Lector".split(" ");
  const subtitleWords = "A la mejor lectora del mundo".split(" ");

  useEffect(() => {
    const btnTimeout = setTimeout(() => setShowButton(true), 3000);
    return () => clearTimeout(btnTimeout);
  }, []);

  return (
    <motion.div
      className="absolute inset-0 flex flex-col items-center justify-center z-10 px-6"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, y: -20, filter: 'blur(10px)' }}
      transition={{ duration: 1, ease: "easeInOut" }}
    >
      <div className="flex flex-col items-center justify-center text-center max-w-4xl">
        <motion.h1
          className="font-playfair text-5xl md:text-7xl lg:text-8xl text-[#2d2a26] font-normal tracking-tight mb-4"
          variants={{
            hidden: { opacity: 0 },
            visible: {
              opacity: 1,
              transition: { staggerChildren: 0.15 }
            }
          }}
          initial="hidden"
          animate="visible"
        >
          {titleWords.map((word, i) => (
            <motion.span
              key={i}
              className="inline-block mr-3 md:mr-5 mb-2"
              variants={{
                hidden: { opacity: 0, y: 30, filter: 'blur(10px)' },
                visible: {
                  opacity: 1,
                  y: 0,
                  filter: 'blur(0px)',
                  transition: { duration: 1, ease: [0.2, 0.65, 0.3, 0.9] }
                }
              }}
            >
              {word}
            </motion.span>
          ))}
        </motion.h1>

        <motion.h2
          className="font-nunito text-lg md:text-2xl text-[#6b665c] font-light tracking-widest mt-2 uppercase"
          variants={{
            hidden: { opacity: 0 },
            visible: {
              opacity: 1,
              transition: { staggerChildren: 0.1, delayChildren: 1.5 }
            }
          }}
          initial="hidden"
          animate="visible"
        >
          {subtitleWords.map((word, i) => (
            <motion.span
              key={i}
              className="inline-block mr-2"
              variants={{
                hidden: { opacity: 0, y: 10 },
                visible: {
                  opacity: 1,
                  y: 0,
                  transition: { duration: 0.8, ease: "easeOut" }
                }
              }}
            >
              {word}
            </motion.span>
          ))}
        </motion.h2>
      </div>

      <div className="h-24 mt-16 flex items-center justify-center">
        <AnimatePresence>
          {showButton && (
            <motion.button
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={onNext}
              className="px-8 py-3 rounded-full bg-transparent border border-[#2d2a26] text-[#2d2a26] font-normal tracking-[0.15em] text-sm md:text-base hover:bg-[#2d2a26] hover:text-[#fdfbf7] transition-all duration-500 flex items-center gap-4 group"
            >
              DESCUBRIR
              <span className="group-hover:translate-x-1 transition-transform duration-300">→</span>
            </motion.button>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}

function SelectionScreen({ onSelect, onBack }) {
  return (
    <motion.div
      className="absolute inset-0 flex flex-col items-center justify-center px-6 sm:px-8 z-10"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, y: -20, filter: 'blur(10px)' }}
      transition={{ duration: 1 }}
    >
      <button
        onClick={onBack}
        className="fixed top-8 left-6 md:left-12 flex items-center gap-3 text-[#6b665c] hover:text-[#2d2a26] transition-colors group z-20 bg-white/50 backdrop-blur-md px-4 py-2 rounded-full border border-[#ece7de]"
      >
        <span className="group-hover:-translate-x-1 transition-transform duration-300">←</span>
        <span className="text-[0.7rem] tracking-[0.2em] uppercase font-semibold">Inicio</span>
      </button>

      <motion.h2
        className="font-playfair text-2xl md:text-4xl text-[#2d2a26] mb-12 md:mb-20 text-center font-normal tracking-wide italic"
        initial={{ opacity: 0, y: -10, filter: 'blur(5px)' }}
        animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
        transition={{ delay: 0.3, duration: 1, ease: "easeOut" }}
      >
        Dos capítulos escritos para ti
      </motion.h2>

      <div className="flex flex-col md:flex-row gap-8 md:gap-16 w-full max-w-3xl justify-center items-center">
        <OptionBox onClick={() => onSelect('leo')} delay={0.6} />
        <OptionBox onClick={() => onSelect('rafael')} delay={0.9} />
      </div>
    </motion.div>
  );
}

function OptionBox({ onClick, delay }) {
  return (
    <motion.div
      className="w-full max-w-[280px] md:max-w-[320px] aspect-square cursor-pointer"
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.8, ease: "easeOut" }}
      onClick={onClick}
      whileHover={{ scale: 1.03 }}
      whileTap={{ scale: 0.97 }}
    >
      <div className="w-full h-full bg-white/60 backdrop-blur-xl rounded-2xl flex flex-col items-center justify-center p-8 group border border-[#ece7de] shadow-[0_10px_40px_-10px_rgba(0,0,0,0.03)] hover:shadow-[0_15px_50px_-10px_rgba(0,0,0,0.06)] transition-all duration-500">
        <div className="absolute top-8 left-1/2 -translate-x-1/2 w-8 h-[1px] bg-[#d0c8b6]" />

        <h3 className="font-playfair text-6xl md:text-7xl font-normal text-[#2d2a26] tracking-widest text-center mt-auto">
          ?
        </h3>

        <div className="mt-auto flex flex-col items-center opacity-40 group-hover:opacity-100 transition-opacity duration-500">
          <span className="text-[0.65rem] tracking-[0.3em] text-[#2d2a26] uppercase mb-2">Abrir</span>
          <div className="w-[1px] h-8 bg-[#2d2a26]" />
        </div>
      </div>
    </motion.div>
  );
}

function LetterPage({ content, onBack }) {
  useEffect(() => {
    // Scroll to top when mounting
    window.scrollTo(0, 0);
  }, []);

  return (
    <motion.div
      className="absolute inset-0 flex flex-col items-center justify-start pt-20 md:pt-32 px-6 sm:px-8 z-10 overflow-y-auto pb-32 scrollbar-hide"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 20 }}
      transition={{ duration: 1, ease: [0.2, 0.65, 0.3, 0.9] }}
    >
      <button
        onClick={onBack}
        className="fixed top-8 left-6 md:left-12 flex items-center gap-3 text-[#6b665c] hover:text-[#2d2a26] transition-colors group z-20 bg-white/50 backdrop-blur-md px-4 py-2 rounded-full border border-[#ece7de]"
      >
        <span className="group-hover:-translate-x-1 transition-transform duration-300">←</span>
        <span className="text-[0.7rem] tracking-[0.2em] uppercase font-semibold">Volver</span>
      </button>

      <div className="w-full max-w-2xl bg-[#fdfcf9] rounded-2xl shadow-[0_20px_60px_-15px_rgba(0,0,0,0.05)] border border-[#eae4d8] p-8 md:p-16 flex flex-col mt-4 md:mt-0 relative">
        {/* Decorative corner accents */}
        <div className="absolute top-6 left-6 w-4 h-4 border-t border-l border-[#d0c8b6] opacity-50" />
        <div className="absolute top-6 right-6 w-4 h-4 border-t border-r border-[#d0c8b6] opacity-50" />
        <div className="absolute bottom-6 left-6 w-4 h-4 border-b border-l border-[#d0c8b6] opacity-50" />
        <div className="absolute bottom-6 right-6 w-4 h-4 border-b border-r border-[#d0c8b6] opacity-50" />

        <div className="w-full flex justify-center mb-12">
          <div className="w-16 h-[1px] bg-[#d0c8b6]" />
        </div>

        <div className="text-center flex-1 flex flex-col justify-center">
          <p className="text-[#4a4742] font-playfair text-[1.1rem] md:text-[1.25rem] leading-[2.2] whitespace-pre-line px-2 md:px-8">
            {content}
          </p>
        </div>

        <div className="w-full flex justify-center mt-12">
          <div className="w-16 h-[1px] bg-[#d0c8b6]" />
        </div>
      </div>
    </motion.div>
  );
}
