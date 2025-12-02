import { motion } from "motion/react";
import { ArrowRight, Sparkles } from "lucide-react";
import type { Lootbox } from "../App";

interface CaseCardProps {
  lootbox: Lootbox;
  index: number;
  delay: number;
  onClick: () => void;
}

export function CaseCard({ lootbox, index, delay, onClick }: CaseCardProps) {
  return (
    <motion.button
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      whileHover={{ 
        y: -8,
        borderColor: 'rgba(139, 92, 246, 0.6)',
        boxShadow: '0 12px 40px rgba(139, 92, 246, 0.3)',
        transition: { duration: 0.2 }
      }}
      transition={{ 
        delay: index * 0.05, 
        duration: 0.5,
        ease: "easeOut"
      }}
      onClick={onClick}
      className="group relative overflow-hidden rounded-xl text-left"
      style={{
        background: 'var(--lootbox-bg-card)',
        border: '2px solid var(--lootbox-border)',
        padding: '0',
      }}
    >
      {/* Featured Badge */}
      {lootbox.featured && (
        <motion.div
          initial={{ scale: 0, rotate: -180 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ delay: delay + index * 0.05 + 0.3, type: "spring" }}
          className="absolute top-3 right-3 z-10"
        >
          <motion.div
            animate={{
              rotate: [0, 10, -10, 0],
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
              ease: "easeInOut"
            }}
            className="w-8 h-8 rounded-full flex items-center justify-center"
            style={{
              background: 'linear-gradient(135deg, #fbbf24, #f59e0b)',
              boxShadow: '0 4px 12px rgba(251, 191, 36, 0.5)'
            }}
          >
            <Sparkles className="w-4 h-4 text-white" />
          </motion.div>
        </motion.div>
      )}

      {/* Image */}
      <div className="aspect-square overflow-hidden relative">
        <img
          src={lootbox.image}
          alt={lootbox.name}
          className="w-full h-full object-cover"
        />
        
        {/* Gradient Overlay */}
        <div 
          className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent opacity-0 group-hover:opacity-100"
          style={{ transition: 'opacity 0.25s ease-out' }}
        />

        {/* Hover "Open Now" Text */}
        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100" style={{ transition: 'opacity 0.25s ease-out' }}>
          <div
            className="px-6 py-2.5 rounded-full"
            style={{
              background: 'rgba(139, 92, 246, 0.95)',
              backdropFilter: 'blur(10px)',
              color: 'white',
              fontWeight: 700,
              fontSize: '0.875rem',
              boxShadow: '0 8px 24px rgba(139, 92, 246, 0.4)',
            }}
          >
            Open Now
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="p-4 space-y-2.5">
        <h3
          style={{
            color: 'var(--lootbox-text-primary)',
            fontWeight: 700,
            fontSize: '0.9375rem',
            lineHeight: 1.3
          }}
        >
          {lootbox.name}
        </h3>

        <div className="flex items-center justify-between">
          <div
            style={{
              color: 'var(--lootbox-green)',
              fontWeight: 800,
              fontSize: '1.25rem'
            }}
          >
            ${lootbox.price.toFixed(2)}
          </div>
          
          <div
            className="w-9 h-9 rounded-full flex items-center justify-center"
            style={{
              background: 'var(--lootbox-bg-tertiary)'
            }}
          >
            <ArrowRight className="w-4 h-4" style={{ color: 'var(--lootbox-blue-primary)' }} />
          </div>
        </div>
      </div>
    </motion.button>
  );
}
