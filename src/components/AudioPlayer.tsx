import React, { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Play, Pause, Music } from 'lucide-react';

const AudioPlayer: React.FC = () => {
  const [isPlaying, setIsPlaying] = useState(true);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    // Attempt to play on mount
    if (audioRef.current) {
      audioRef.current.play().catch((e) => {
        console.warn("Autoplay was blocked by browser:", e);
        setIsPlaying(false); // Revert to play button if blocked
      });
    }
  }, []);

  const togglePlay = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play().catch(e => console.error("Error playing audio:", e));
      }
      setIsPlaying(!isPlaying);
    }
  };

  useEffect(() => {
    const handleEnded = () => setIsPlaying(false);
    const audio = audioRef.current;
    if (audio) {
      audio.addEventListener('ended', handleEnded);
      return () => audio.removeEventListener('ended', handleEnded);
    }
  }, []);

  return (
    <>
      <audio ref={audioRef} src="/bgm.mp3" loop autoPlay preload="auto" />
      <motion.button
        onClick={togglePlay}
        initial={{ opacity: 0, scale: 0 }}
        animate={{ opacity: 1, scale: 1 }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        style={{
          position: 'fixed',
          bottom: '30px',
          right: '30px',
          width: '60px',
          height: '60px',
          borderRadius: '50%',
          background: 'var(--accent-color)',
          color: 'var(--bg-color)',
          border: 'none',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          cursor: 'pointer',
          boxShadow: '0 4px 20px rgba(212, 175, 55, 0.4)',
          zIndex: 1000,
        }}
      >
        {isPlaying ? <Pause size={28} /> : <Music size={28} />}
        
        {/* Ripple effect when playing */}
        {isPlaying && (
          <motion.div
            style={{
              position: 'absolute',
              width: '100%',
              height: '100%',
              borderRadius: '50%',
              border: '2px solid var(--accent-color)',
              zIndex: -1
            }}
            animate={{
              scale: [1, 1.5, 2],
              opacity: [0.8, 0.3, 0]
            }}
            transition={{
              duration: 1.5,
              repeat: Infinity,
              ease: "easeOut"
            }}
          />
        )}
      </motion.button>
    </>
  );
};

export default AudioPlayer;
