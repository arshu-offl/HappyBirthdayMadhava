import React from 'react';
import { motion } from 'framer-motion';
import type { Memory } from '../data/memories';

interface MemoryCardProps {
  memory: Memory;
  index: number;
}

const MemoryCard: React.FC<MemoryCardProps> = ({ memory, index }) => {
  const isEven = index % 2 === 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      style={{
        display: 'flex',
        flexDirection: isEven ? 'row' : 'row-reverse',
        alignItems: 'center',
        gap: '30px',
        marginBottom: '100px',
        flexWrap: 'wrap',
      }}
    >
      <div 
        className="glass-card"
        style={{
          flex: '1 1 300px',
          padding: '15px',
          overflow: 'hidden',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          boxShadow: '0 10px 30px rgba(0,0,0,0.3)',
          transition: 'transform 0.3s ease',
        }}
      >
        <motion.div
          whileHover={{ scale: 1.05 }}
          transition={{ duration: 0.3 }}
          style={{ width: '100%', height: '100%', borderRadius: '10px', overflow: 'hidden' }}
        >
          {memory.type === 'video' ? (
            <video 
              src={memory.src} 
              controls 
              autoPlay 
              muted 
              loop
              style={{
                width: '100%',
                height: 'auto',
                display: 'block',
                borderRadius: '10px',
                objectFit: 'cover'
              }}
            />
          ) : (
            <img 
              src={memory.src} 
              alt="Memory" 
              style={{
                width: '100%',
                height: 'auto',
                display: 'block',
                borderRadius: '10px',
                objectFit: 'cover'
              }}
            />
          )}
        </motion.div>
      </div>

      <div style={{ flex: '1 1 300px', textAlign: isEven ? 'left' : 'right' }}>
        <h3 
          className="tamil-text"
          style={{
            fontSize: '1.8rem',
            lineHeight: 1.5,
            color: 'var(--text-primary)',
            textShadow: '0 2px 10px rgba(0,0,0,0.5)',
            marginBottom: '10px'
          }}
        >
          {memory.description}
        </h3>
        <div 
          style={{ 
            height: '3px', 
            width: '50px', 
            background: 'var(--accent-color)', 
            marginLeft: isEven ? '0' : 'auto',
            marginRight: isEven ? 'auto' : '0',
            marginTop: '15px'
          }}
        />
      </div>
    </motion.div>
  );
};

export default MemoryCard;
