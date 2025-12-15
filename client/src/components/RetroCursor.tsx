import { useEffect, useState, useRef } from "react";

interface TrailParticle {
  id: number;
  x: number;
  y: number;
  opacity: number;
}

export function RetroCursor() {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isVisible, setIsVisible] = useState(false);
  const [trail, setTrail] = useState<TrailParticle[]>([]);
  const particleId = useRef(0);
  const lastPosition = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const updatePosition = (e: MouseEvent) => {
      const newX = e.clientX;
      const newY = e.clientY;
      
      const dx = newX - lastPosition.current.x;
      const dy = newY - lastPosition.current.y;
      const distance = Math.sqrt(dx * dx + dy * dy);
      
      if (distance > 8) {
        particleId.current += 1;
        setTrail(prev => [
          ...prev.slice(-20),
          {
            id: particleId.current,
            x: newX + (Math.random() - 0.5) * 6,
            y: newY + (Math.random() - 0.5) * 6,
            opacity: 1
          }
        ]);
        lastPosition.current = { x: newX, y: newY };
      }
      
      setPosition({ x: newX, y: newY });
      setIsVisible(true);
    };

    const handleMouseLeave = () => setIsVisible(false);
    const handleMouseEnter = () => setIsVisible(true);

    window.addEventListener("mousemove", updatePosition);
    document.addEventListener("mouseleave", handleMouseLeave);
    document.addEventListener("mouseenter", handleMouseEnter);

    return () => {
      window.removeEventListener("mousemove", updatePosition);
      document.removeEventListener("mouseleave", handleMouseLeave);
      document.removeEventListener("mouseenter", handleMouseEnter);
    };
  }, []);

  useEffect(() => {
    if (trail.length === 0) return;
    
    const fadeInterval = setInterval(() => {
      setTrail(prev => 
        prev
          .map(p => ({ ...p, opacity: p.opacity - 0.08 }))
          .filter(p => p.opacity > 0)
      );
    }, 50);

    return () => clearInterval(fadeInterval);
  }, [trail.length > 0]);

  if (!isVisible) return null;

  return (
    <>
      {trail.map((particle) => (
        <div
          key={particle.id}
          className="retro-cursor-particle"
          style={{
            left: particle.x,
            top: particle.y,
            opacity: particle.opacity,
          }}
        />
      ))}
      <div
        className="retro-cursor-glow"
        style={{
          left: position.x,
          top: position.y,
        }}
      />
      <div
        className="retro-cursor-core"
        style={{
          left: position.x,
          top: position.y,
        }}
      />
    </>
  );
}
