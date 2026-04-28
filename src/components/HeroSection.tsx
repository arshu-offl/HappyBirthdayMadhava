import React from 'react';
import { motion } from 'framer-motion';
import { Heart } from 'lucide-react';

const HeroSection: React.FC = () => {
  return (
    <section style={{
      height: '100vh',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'center',
      alignItems: 'center',
      position: 'relative',
      overflow: 'hidden'
    }}>
      {/* Background Floating Elements */}
      {[...Array(15)].map((_, i) => (
        <motion.div
          key={i}
          style={{
            position: 'absolute',
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            opacity: 0.1,
            color: 'var(--accent-color)'
          }}
          animate={{
            y: [0, -100, 0],
            scale: [1, 1.2, 1],
            rotate: [0, 180, 360]
          }}
          transition={{
            duration: 10 + Math.random() * 10,
            repeat: Infinity,
            ease: "linear"
          }}
        >
          <Heart size={Math.random() * 40 + 10} />
        </motion.div>
      ))}

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, ease: "easeOut" }}
        style={{ textAlign: 'center', zIndex: 10 }}
      >
        <motion.h2 
          className="tamil-text"
          style={{ 
            fontSize: '1.5rem', 
            color: 'var(--accent-color)',
            marginBottom: '1rem',
            letterSpacing: '2px'
          }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 1 }}
        >
          உலகின் சிறந்த அம்மாவிற்கு
        </motion.h2>

        <h1 
          className="tamil-text gold-gradient"
          style={{ 
            fontSize: 'clamp(3rem, 8vw, 6rem)', 
            fontWeight: 800,
            lineHeight: 1.2,
            marginBottom: '1rem',
            textShadow: '0 4px 20px rgba(0,0,0,0.5)'
          }}
        >
          இனிய பிறந்தநாள் நல்வாழ்த்துக்கள் <br /> அம்மா
        </h1>

        <motion.p
          style={{
            fontSize: '1.2rem',
            color: 'var(--text-secondary)',
            maxWidth: '600px',
            margin: '0 auto',
            padding: '0 20px'
          }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 1 }}
        >
          Scroll down to walk through our beautiful memories...
        </motion.p>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        style={{
          position: 'absolute',
          bottom: '40px',
          left: '50%',
          transform: 'translateX(-50%)',
          width: '30px',
          height: '50px',
          border: '2px solid var(--text-secondary)',
          borderRadius: '15px',
          display: 'flex',
          justifyContent: 'center',
          padding: '5px'
        }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
      >
        <motion.div
          style={{
            width: '6px',
            height: '10px',
            backgroundColor: 'var(--accent-color)',
            borderRadius: '3px'
          }}
          animate={{
            y: [0, 25, 0],
            opacity: [1, 0, 1]
          }}
          transition={{
            duration: 1.5,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
      </motion.div>
    </section>
  );
};

export default HeroSection;
