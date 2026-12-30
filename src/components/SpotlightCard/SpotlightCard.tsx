import React, { useRef, useState } from 'react';

interface SpotlightCardProps {
  children: React.ReactNode;
  className?: string;
  innerClassName?: string;
  accent?: boolean;
  onClick?: () => void;
}

export const SpotlightCard: React.FC<SpotlightCardProps> = ({
  children,
  className = '',
  innerClassName = '',
  accent = false,
  onClick,
}) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const [coords, setCoords] = useState({ x: 0, y: 0, active: false });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    setCoords({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
      active: true,
    });
  };

  const handleMouseLeave = () => {
    setCoords((prev) => ({ ...prev, active: false }));
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={onClick}
      className={`relative overflow-hidden ${accent ? 'bezel-shell-accent' : 'bezel-shell'} ${className}`}
    >
      <div className={`bezel-core relative w-full h-full overflow-hidden flex flex-col ${innerClassName}`}>
        {/* Cursor-tracked Electric Volt radial glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -inset-px transition-opacity duration-500 z-10"
          style={{
            opacity: coords.active ? 1 : 0,
            background: `radial-gradient(400px circle at ${coords.x}px ${coords.y}px, rgba(198, 255, 0, 0.14), transparent 65%)`,
          }}
        />
        {children}
      </div>
    </div>
  );
};
