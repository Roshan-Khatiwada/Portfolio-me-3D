import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

const TypingText = ({ text = "", speed = 20 }) => {
  const [displayedText, setDisplayedText] = useState('');
  
  useEffect(() => {
    if (!text || typeof text !== 'string') return;  // Ensure text is valid

    let cancelled = false;
    let timeoutId;

    setDisplayedText('');

    const typeChar = (index) => {
      if (cancelled || index >= text.length) return;
      // Slice instead of appending a single char, so a stray duplicate tick
      // can never leave repeated/garbled letters in the output.
      setDisplayedText(text.slice(0, index + 1));
      timeoutId = setTimeout(() => typeChar(index + 1), speed);
    };

    typeChar(0);

    return () => {
      cancelled = true;
      clearTimeout(timeoutId);
    };
  }, [text, speed]);

  return (
    <motion.p
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1 }}
    >
      {displayedText}
    </motion.p>
  );
};

export default TypingText;
