import { motion } from 'framer-motion';
import { ReactNode, useState } from 'react';

interface PlanetData {
  id: string;
  name: string;
  color: string;
  size: number;
  orbitRadius: number;
  orbitDuration: number;
  destination?: string;
  icon?: ReactNode;
  onClick?: () => void;
}

interface SolarSystemProps {
  id: string;
  name: string;
  description: string;
  centerColor: string;
  planets: PlanetData[];
  position?: { x: number; y: number };
  scale?: number;
  onCenterClick?: () => void;
  isSelected?: boolean;
}

const OrbitPath = ({ radius }: { radius: number }) => (
  <motion.div
    className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/10"
    style={{
      width: radius * 2,
      height: radius * 2,
    }}
    animate={{
      borderColor: ['rgba(255,255,255,0.1)', 'rgba(255,255,255,0.2)', 'rgba(255,255,255,0.1)'],
    }}
    transition={{ duration: 4, repeat: Infinity }}
  />
);

const Planet = ({ 
  planet, 
  isHovered,
  onHover,
  onLeave,
  onPlanetClick,
}: { 
  planet: PlanetData;
  isHovered: boolean;
  onHover: () => void;
  onLeave: () => void;
  onPlanetClick: (destination: string) => void;
}) => {
  const handleClick = () => {
    if (planet.destination) {
      onPlanetClick(planet.destination);
    }
    planet.onClick?.();
  };

  return (
    <motion.div
      className="absolute left-1/2 top-1/2"
      style={{
        width: planet.orbitRadius * 2,
        height: planet.orbitRadius * 2,
        marginLeft: -planet.orbitRadius,
        marginTop: -planet.orbitRadius,
      }}
      animate={{ rotate: 360 }}
      transition={{
        duration: planet.orbitDuration,
        repeat: Infinity,
        ease: 'linear',
      }}
    >
      <motion.div
        className="absolute cursor-pointer"
        style={{
          left: '50%',
          top: 0,
          marginLeft: -planet.size / 2,
          marginTop: -planet.size / 2,
        }}
        animate={{ rotate: -360 }} // Counter-rotate to keep planet upright
        transition={{
          duration: planet.orbitDuration,
          repeat: Infinity,
          ease: 'linear',
        }}
        whileHover={{ scale: 1.5 }}
        onMouseEnter={onHover}
        onMouseLeave={onLeave}
        onClick={handleClick}
      >
        {/* Planet glow */}
        <motion.div
          className="absolute inset-0 rounded-full blur-md"
          style={{
            backgroundColor: planet.color,
            opacity: isHovered ? 0.8 : 0.3,
          }}
          animate={{
            scale: isHovered ? [1, 1.5, 1] : 1,
          }}
          transition={{ duration: 0.8, repeat: isHovered ? Infinity : 0 }}
        />
        
        {/* Planet body with crater texture */}
        <div
          className="relative rounded-full shadow-lg flex items-center justify-center overflow-hidden"
          style={{
            width: planet.size,
            height: planet.size,
            background: `radial-gradient(circle at 30% 30%, ${planet.color}, ${planet.color}88)`,
            boxShadow: `0 0 ${planet.size}px ${planet.color}44, inset -3px -3px ${planet.size / 3}px rgba(0,0,0,0.3)`,
          }}
        >
          {/* Surface texture */}
          <div className="absolute inset-0 opacity-20">
            {[...Array(3)].map((_, i) => (
              <div
                key={i}
                className="absolute rounded-full bg-black/30"
                style={{
                  width: planet.size * 0.2,
                  height: planet.size * 0.15,
                  left: `${20 + i * 25}%`,
                  top: `${30 + i * 15}%`,
                }}
              />
            ))}
          </div>
          {planet.icon}
        </div>
        
        {/* Planet name tooltip with navigation hint */}
        <motion.div
          className="absolute left-1/2 -translate-x-1/2 whitespace-nowrap px-3 py-1.5 rounded-lg bg-black/90 backdrop-blur-sm border border-white/20"
          style={{ top: planet.size + 12 }}
          initial={{ opacity: 0, y: -5 }}
          animate={{ opacity: isHovered ? 1 : 0, y: isHovered ? 0 : -5 }}
        >
          <div className="text-white text-xs font-medium">{planet.name}</div>
          {planet.destination && (
            <div className="text-white/60 text-xs">Click to visit →</div>
          )}
        </motion.div>
      </motion.div>
    </motion.div>
  );
};

const CenterStar = ({ 
  color, 
  name,
  description,
  isHovered,
  isSelected,
  onHover,
  onLeave,
  onClick,
}: { 
  color: string;
  name: string;
  description: string;
  isHovered: boolean;
  isSelected?: boolean;
  onHover: () => void;
  onLeave: () => void;
  onClick?: () => void;
}) => (
  <motion.div
    className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 cursor-pointer"
    whileHover={{ scale: 1.2 }}
    onMouseEnter={onHover}
    onMouseLeave={onLeave}
    onClick={onClick}
  >
    {/* Corona effect - multiple layers */}
    {[0, 1, 2].map((layer) => (
      <motion.div
        key={layer}
        className="absolute rounded-full"
        style={{
          inset: -8 * (layer + 1),
          background: `radial-gradient(circle, ${color}${60 - layer * 20} 0%, transparent 70%)`,
        }}
        animate={{
          scale: [1, 1.2 + layer * 0.1, 1],
          opacity: [0.3, 0.6, 0.3],
          rotate: layer % 2 === 0 ? [0, 360] : [360, 0],
        }}
        transition={{ 
          duration: 3 + layer, 
          repeat: Infinity,
          rotate: { duration: 20 + layer * 5, repeat: Infinity, ease: 'linear' },
        }}
      />
    ))}
    
    {/* Star body with animated surface */}
    <motion.div
      className="relative w-20 h-20 rounded-full overflow-hidden"
      style={{
        background: `radial-gradient(circle at 40% 40%, white, ${color})`,
        boxShadow: `0 0 60px ${color}, 0 0 100px ${color}88`,
      }}
      animate={{
        boxShadow: isSelected 
          ? [`0 0 80px ${color}`, `0 0 120px ${color}`, `0 0 80px ${color}`]
          : [`0 0 60px ${color}`, `0 0 80px ${color}88`, `0 0 60px ${color}`],
      }}
      transition={{ duration: 1.5, repeat: Infinity }}
    >
      {/* Solar flares */}
      <motion.div
        className="absolute inset-0"
        style={{
          background: `conic-gradient(from 0deg, transparent, ${color}44, transparent, ${color}44, transparent)`,
        }}
        animate={{ rotate: 360 }}
        transition={{ duration: 10, repeat: Infinity, ease: 'linear' }}
      />
    </motion.div>
    
    {/* Info tooltip */}
    <motion.div
      className="absolute left-1/2 -translate-x-1/2 top-28 w-56 p-4 rounded-xl bg-black/95 backdrop-blur-sm border border-white/20 z-50"
      initial={{ opacity: 0, y: -10, scale: 0.9 }}
      animate={{ 
        opacity: isHovered ? 1 : 0, 
        y: isHovered ? 0 : -10,
        scale: isHovered ? 1 : 0.9,
      }}
    >
      <h3 className="text-white font-bold text-sm mb-2">{name}</h3>
      <p className="text-white/70 text-xs mb-3">{description}</p>
      <div className="text-xs text-cyan-400">✨ Click to explore this realm</div>
    </motion.div>
  </motion.div>
);

export default function SolarSystem({
  id,
  name,
  description,
  centerColor,
  planets,
  position = { x: 50, y: 50 },
  scale = 1,
  onCenterClick,
  isSelected,
}: SolarSystemProps) {
  const [hoveredPlanet, setHoveredPlanet] = useState<string | null>(null);
  const [centerHovered, setCenterHovered] = useState(false);

  const handlePlanetClick = (destination: string) => {
    const element = document.getElementById(destination);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <motion.div
      className="absolute"
      style={{
        left: `${position.x}%`,
        top: `${position.y}%`,
        transform: `translate(-50%, -50%) scale(${scale})`,
      }}
      initial={{ opacity: 0, scale: 0.5 }}
      animate={{ 
        opacity: 1, 
        scale: isSelected ? scale * 1.1 : scale,
      }}
      transition={{ duration: 1, ease: 'easeOut' }}
    >
      {/* Orbit paths */}
      {planets.map((planet) => (
        <OrbitPath key={`orbit-${planet.id}`} radius={planet.orbitRadius} />
      ))}
      
      {/* Planets */}
      {planets.map((planet) => (
        <Planet
          key={planet.id}
          planet={planet}
          isHovered={hoveredPlanet === planet.id}
          onHover={() => setHoveredPlanet(planet.id)}
          onLeave={() => setHoveredPlanet(null)}
          onPlanetClick={handlePlanetClick}
        />
      ))}
      
      {/* Center star */}
      <CenterStar
        color={centerColor}
        name={name}
        description={description}
        isHovered={centerHovered}
        isSelected={isSelected}
        onHover={() => setCenterHovered(true)}
        onLeave={() => setCenterHovered(false)}
        onClick={onCenterClick}
      />
    </motion.div>
  );
}