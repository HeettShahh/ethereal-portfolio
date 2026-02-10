import { motion, useMotionValue, useTransform, PanInfo } from 'framer-motion';
import { useState, ReactNode } from 'react';
import { cn } from '@/lib/utils';

interface CardStackProps {
  cards: {
    id: string;
    content: ReactNode;
    gradient?: string;
  }[];
  className?: string;
  onCardRemove?: (id: string) => void;
}

export default function CardStack({ cards, className, onCardRemove }: CardStackProps) {
  const [currentCards, setCurrentCards] = useState(cards);

  const removeCard = (id: string) => {
    setCurrentCards((prev) => prev.filter((card) => card.id !== id));
    onCardRemove?.(id);
  };

  return (
    <div className={cn('relative h-[400px] w-full max-w-md mx-auto', className)}>
      {currentCards.map((card, index) => (
        <StackCard
          key={card.id}
          card={card}
          index={index}
          totalCards={currentCards.length}
          onRemove={() => removeCard(card.id)}
        />
      ))}
    </div>
  );
}

interface StackCardProps {
  card: {
    id: string;
    content: ReactNode;
    gradient?: string;
  };
  index: number;
  totalCards: number;
  onRemove: () => void;
}

function StackCard({ card, index, totalCards, onRemove }: StackCardProps) {
  const x = useMotionValue(0);
  const rotate = useTransform(x, [-200, 200], [-25, 25]);
  const opacity = useTransform(x, [-200, -100, 0, 100, 200], [0, 1, 1, 1, 0]);
  const nopeOpacity = useTransform(x, [-200, -50], [1, 0]);
  const likeOpacity = useTransform(x, [50, 200], [0, 1]);
  
  const isTop = index === totalCards - 1;
  const scale = 1 - (totalCards - 1 - index) * 0.05;
  const yOffset = (totalCards - 1 - index) * 10;

  const handleDragEnd = (_event: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
    if (Math.abs(info.offset.x) > 150) {
      onRemove();
    }
  };

  return (
    <motion.div
      className={cn(
        'absolute inset-x-0 mx-auto w-[90%] h-[350px] rounded-2xl overflow-hidden',
        'glass border border-white/20 cursor-grab active:cursor-grabbing'
      )}
      style={{
        x,
        rotate,
        opacity,
        scale,
        y: yOffset,
        zIndex: index,
      }}
      initial={{ scale: 0.9, y: 50, opacity: 0 }}
      animate={{ scale, y: yOffset, opacity: 1 }}
      exit={{ x: 300, opacity: 0, rotate: 25 }}
      transition={{ type: 'spring', stiffness: 200, damping: 20 }}
      drag={isTop ? 'x' : false}
      dragConstraints={{ left: 0, right: 0 }}
      dragElastic={0.7}
      onDragEnd={handleDragEnd}
      whileHover={isTop ? { scale: scale * 1.02 } : {}}
    >
      {/* Gradient overlay */}
      <div
        className={cn(
          'absolute inset-0 opacity-30',
          card.gradient || 'bg-gradient-to-br from-accent to-primary'
        )}
      />

      {/* Swipe indicators */}
      {isTop && (
        <>
          <motion.div
            className="absolute left-4 top-4 px-3 py-1 rounded-full bg-red-500 text-white text-sm font-bold"
            style={{ opacity: nopeOpacity }}
          >
            NOPE
          </motion.div>
          <motion.div
            className="absolute right-4 top-4 px-3 py-1 rounded-full bg-green-500 text-white text-sm font-bold"
            style={{ opacity: likeOpacity }}
          >
            LIKE
          </motion.div>
        </>
      )}

      {/* Content */}
      <div className="relative z-10 h-full p-6 flex flex-col">
        {card.content}
      </div>

      {/* Card shadow/reflection */}
      <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black/40 to-transparent" />
    </motion.div>
  );
}
