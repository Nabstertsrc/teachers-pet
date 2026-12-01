import { useState, useEffect } from 'react';
import Lottie from 'lottie-react';

// Free public Lottie JSON URLs (from Lottiefiles CDN or unpkg)
export const LOTTIE_ANIMATIONS = {
  loading: 'https://assets2.lottiefiles.com/packages/lf20_p8bfn5to.json', // Dots loading
  empty: 'https://assets9.lottiefiles.com/packages/lf20_qh5z2lqj.json', // Empty box/ghost
  success: 'https://assets5.lottiefiles.com/packages/lf20_touohxv0.json', // Checkmark
  generating: 'https://assets1.lottiefiles.com/packages/lf20_z4cshyho.json', // AI generating/brain
  celebration: 'https://assets4.lottiefiles.com/packages/lf20_obhph3sh.json', // Confetti
  teacher: 'https://assets7.lottiefiles.com/packages/lf20_bhebjzpu.json', // Teacher at board
  books: 'https://assets8.lottiefiles.com/packages/lf20_t2xdz9k1.json', // Stack of books
};

export default function LottiePlayer({ animation = 'loading', width = 200, height = 200, loop = true, style = {} }) {
  const [animationData, setAnimationData] = useState(null);
  const [error, setError] = useState(false);

  useEffect(() => {
    const url = LOTTIE_ANIMATIONS[animation];
    if (!url) {
      setError(true);
      return;
    }

    fetch(url)
      .then((res) => {
        if (!res.ok) throw new Error('Failed to load animation');
        return res.json();
      })
      .then((data) => {
        setAnimationData(data);
      })
      .catch((err) => {
        console.error("Lottie fetch error:", err);
        setError(true);
      });
  }, [animation]);

  if (error) {
    return <div style={{ width, height, display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: 0.5 }}>{animation === 'loading' ? 'Loading...' : ''}</div>;
  }

  if (!animationData) {
    return <div style={{ width, height, display: 'flex', alignItems: 'center', justifyContent: 'center' }}><div className="spinner" style={{ width: 30, height: 30 }} /></div>;
  }

  return (
    <Lottie 
      animationData={animationData} 
      loop={loop} 
      style={{ width, height, ...style }} 
    />
  );
}
