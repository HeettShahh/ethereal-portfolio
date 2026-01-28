import { motion } from 'framer-motion';
import { ReactNode, useState } from 'react';

interface PlanetData {
  id: string;
  name: string;
  color: string;
  size: number;
  orbitRadius: number;
  orbitDuration: number;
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
}

const OrbitPath = ({ radius }: { radius: number }) => (
  <div
    className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/10"
    style={{
      width: radius * 2,
      height: radius * 2,
    }}
  />
);

const Planet = ({ 
  planet, 
  isHovered,
  onHover,
  onLeave,
}: { 
  planet: PlanetData;
  isHovered: boolean;
  onHover: () => void;
  onLeave: () => void;
}) => {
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
        whileHover={{ scale: 1.3 }}
        onMouseEnter={onHover}
        onMouseLeave={onLeave}
        onClick={planet.onClick}
      >
        {/* Planet glow */}
        <motion.div
          className="absolute inset-0 rounded-full blur-md"
          style={{
            backgroundColor: planet.color,
            opacity: isHovered ? 0.6 : 0.3,
          }}
          animate={{
            scale: isHovered ? [1, 1.3, 1] : 1,
          }}
          transition={{ duration: 1, repeat: isHovered ? Infinity : 0 }}
        />
        
        {/* Planet body */}
        <div
          className="relative rounded-full shadow-lg flex items-center justify-center"
          style={{
            width: planet.size,
            height: planet.size,
            background: `radial-gradient(circle at 30% 30%, ${planet.color}, ${planet.color}88)`,
            boxShadow: `0 0 ${planet.size}px ${planet.color}44`,
          }}
        >
          {planet.icon}
        </div>
        
        {/* Planet name tooltip */}
        <motion.div
          className="absolute left-1/2 -translate-x-1/2 whitespace-nowrap px-2 py-1 rounded bg-black/80 text-white text-xs"
          style={{ top: planet.size + 8 }}
          initial={{ opacity: 0, y: -5 }}
          animate={{ opacity: isHovered ? 1 : 0, y: isHovered ? 0 : -5 }}
        >
          {planet.name}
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
  onHover,
  onLeave,
}: { 
  color: string;
  name: string;
  description: string;
  isHovered: boolean;
  onHover: () => void;
  onLeave: () => void;
}) => (
  <motion.div
    className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 cursor-pointer"
    whileHover={{ scale: 1.1 }}
    onMouseEnter={onHover}
    onMouseLeave={onLeave}
  >
    {/* Corona effect */}
    <motion.div
      className="absolute -inset-8 rounded-full"
      style={{
        background: `radial-gradient(circle, ${color}66 0%, transparent 70%)`,
      }}
      animate={{
        scale: [1, 1.2, 1],
        opacity: [0.5, 0.8, 0.5],
      }}
      transition={{ duration: 3, repeat: Infinity }}
    />
    
    {/* Star body */}
    <motion.div
      className="relative w-20 h-20 rounded-full"
      style={{
        background: `radial-gradient(circle at 40% 40%, white, ${color})`,
        boxShadow: `0 0 60px ${color}, 0 0 100px ${color}88`,
      }}
      animate={{
        boxShadow: [
          `0 0 60px ${color}, 0 0 100px ${color}88`,
          `0 0 80px ${color}, 0 0 120px ${color}aa`,
          `0 0 60px ${color}, 0 0 100px ${color}88`,
        ],
      }}
      transition={{ duration: 2, repeat: Infinity }}
    />
    
    {/* Info tooltip */}
    <motion.div
      className="absolute left-1/2 -translate-x-1/2 top-24 w-48 p-3 rounded-lg bg-black/90 backdrop-blur-sm border border-white/20"
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: isHovered ? 1 : 0, y: isHovered ? 0 : -10 }}
    >
      <h3 className="text-white font-bold text-sm mb-1">{name}</h3>
      <p className="text-white/70 text-xs">{description}</p>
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
}: SolarSystemProps) {
  const [hoveredPlanet, setHoveredPlanet] = useState<string | null>(null);
  const [centerHovered, setCenterHovered] = useState(false);

  return (
    <motion.div
      className="absolute"
      style={{
        left: `${position.x}%`,
        top: `${position.y}%`,
        transform: `translate(-50%, -50%) scale(${scale})`,
      }}
      initial={{ opacity: 0, scale: 0.5 }}
      animate={{ opacity: 1, scale }}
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
        />
      ))}
      
      {/* Center star */}
      <CenterStar
        color={centerColor}
        name={name}
        description={description}
        isHovered={centerHovered}
        onHover={() => setCenterHovered(true)}
        onLeave={() => setCenterHovered(false)}
      />
    </motion.div>
  );
}
