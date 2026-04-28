import React from 'react';
import HeroSection from './components/HeroSection';
import MemoryCard from './components/MemoryCard';
import AudioPlayer from './components/AudioPlayer';
import { memories } from './data/memories';
import { motion } from 'framer-motion';

function App() {
  return (
    <div style={{ position: 'relative', width: '100%' }}>
      {/* Background decoration */}
      <div 
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: '100vw',
          height: '100vh',
          background: 'radial-gradient(circle at 50% 50%, rgba(20, 20, 25, 1) 0%, rgba(10, 10, 15, 1) 100%)',
          zIndex: -1
        }}
      />
      
      <AudioPlayer />
      <HeroSection />

      <main 
        style={{ 
          maxWidth: '1000px', 
          margin: '0 auto', 
          padding: '2rem 20px',
          paddingBottom: '100px'
        }}
      >
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          {memories.map((memory, index) => (
            <MemoryCard key={memory.id} memory={memory} index={index} />
          ))}
        </div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          style={{
            textAlign: 'center',
            marginTop: '100px',
            padding: '40px 20px',
            background: 'var(--card-bg)',
            borderRadius: '20px',
            border: '1px solid var(--card-border)',
            backdropFilter: 'blur(10px)'
          }}
        >
          <h2 className="tamil-text gold-gradient" style={{ fontSize: '2.5rem', marginBottom: '15px' }}>
            என்றும் அன்புடன்...
          </h2>
          <p style={{ color: 'var(--text-secondary)', fontSize: '1.2rem' }}>
            We love you endlessly, Amma! ❤️
          </p>
        </motion.div>
      </main>
    </div>
  );
}

export default App;
