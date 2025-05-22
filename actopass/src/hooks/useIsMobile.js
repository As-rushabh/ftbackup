// 📁 src/hooks/useIsMobile.js
import { useState, useEffect } from 'react';

export default function useIsMobile(breakpoint = 768) {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth <= breakpoint);
    };

    checkMobile(); // Run on mount

    window.addEventListener('resize', checkMobile); // Update on resize
    return () => window.removeEventListener('resize', checkMobile); // Cleanup
  }, [breakpoint]);

  return isMobile;
}
