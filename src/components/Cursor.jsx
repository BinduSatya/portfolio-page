import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const Cursor = () => {
  const [mousePosition, setMousePosition] = useState({
    x: 0,
    y: 0
  });
  
  const [isHovering, setIsHovering] = useState(false);

  useEffect(() => {
    const updateMousePosition = (e) => {
      setMousePosition({
        x: e.clientX,
        y: e.clientY
      });
    };

    const handleMouseOver = (e) => {
      if (
        e.target.tagName.toLowerCase() === 'button' ||
        e.target.tagName.toLowerCase() === 'a' ||
        e.target.closest('button') ||
        e.target.closest('a') ||
        e.target.classList.contains('project-card')
      ) {
        setIsHovering(true);
      } else {
        setIsHovering(false);
      }
    };

    window.addEventListener('mousemove', updateMousePosition);
    window.addEventListener('mouseover', handleMouseOver);

    return () => {
      window.removeEventListener('mousemove', updateMousePosition);
      window.removeEventListener('mouseover', handleMouseOver);
    };
  }, []);

  return (
    <motion.div
      className="fixed top-0 left-0 w-2.5 h-2.5 bg-[var(--color-primary)] rounded-full pointer-events-none z-[9999] mix-blend-screen"
      animate={{
        x: mousePosition.x - 5,
        y: mousePosition.y - 5,
        scale: isHovering ? 2 : 1,
        opacity: isHovering ? 0.8 : 0.4,
      }}
      transition={{
        type: "tween",
        ease: "backOut",
        duration: 0.15
      }}
      style={{
        boxShadow: "0 0 10px rgba(0, 255, 156, 0.8)"
      }}
    />
  );
};

export default Cursor;
