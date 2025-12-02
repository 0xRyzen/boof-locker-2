import { motion } from "motion/react";
import { Trophy, Star, Zap, Gift, Target, Crown } from "lucide-react";

export function FloatingShapes() {
  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {/* Animated circles */}
      <motion.div
        animate={{
          x: [0, 100, 0],
          y: [0, -100, 0],
          scale: [1, 1.2, 1],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: "easeInOut"
        }}
        className="absolute top-20 left-10 w-64 h-64 rounded-full"
        style={{
          background: 'radial-gradient(circle, rgba(139, 92, 246, 0.08), transparent)',
          filter: 'blur(40px)'
        }}
      />
      
      <motion.div
        animate={{
          x: [0, -80, 0],
          y: [0, 80, 0],
          scale: [1, 1.3, 1],
        }}
        transition={{
          duration: 25,
          repeat: Infinity,
          ease: "easeInOut"
        }}
        className="absolute top-1/3 right-20 w-96 h-96 rounded-full"
        style={{
          background: 'radial-gradient(circle, rgba(6, 182, 212, 0.06), transparent)',
          filter: 'blur(50px)'
        }}
      />

      <motion.div
        animate={{
          x: [0, 60, 0],
          y: [0, -60, 0],
          scale: [1, 1.1, 1],
        }}
        transition={{
          duration: 18,
          repeat: Infinity,
          ease: "easeInOut"
        }}
        className="absolute bottom-32 left-1/3 w-80 h-80 rounded-full"
        style={{
          background: 'radial-gradient(circle, rgba(236, 72, 153, 0.06), transparent)',
          filter: 'blur(45px)'
        }}
      />

      {/* Additional ambient lights */}
      <motion.div
        animate={{
          opacity: [0.1, 0.3, 0.1],
          scale: [1, 1.5, 1],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut"
        }}
        className="absolute top-1/2 left-1/4 w-72 h-72 rounded-full"
        style={{
          background: 'radial-gradient(circle, rgba(139, 92, 246, 0.05), transparent)',
          filter: 'blur(60px)'
        }}
      />

      <motion.div
        animate={{
          opacity: [0.1, 0.25, 0.1],
          scale: [1, 1.4, 1],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 2
        }}
        className="absolute bottom-1/4 right-1/3 w-80 h-80 rounded-full"
        style={{
          background: 'radial-gradient(circle, rgba(236, 72, 153, 0.04), transparent)',
          filter: 'blur(55px)'
        }}
      />
    </div>
  );
}

export function AchievementBanner() {
  const achievements = [
    { icon: Trophy, value: "$2.8M+", label: "Total Paid Out", color: "#fbbf24" },
    { icon: Star, value: "99.8%", label: "Satisfaction Rate", color: "#8b5cf6" },
    { icon: Target, value: "1M+", label: "Cases Opened", color: "#06b6d4" },
    { icon: Crown, value: "#1", label: "Top Rated Platform", color: "#ec4899" },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.8 }}
      className="grid grid-cols-2 md:grid-cols-4 gap-4"
    >
      {achievements.map((achievement, index) => {
        const Icon = achievement.icon;
        return (
          <motion.div
            key={achievement.label}
            initial={{ opacity: 0, scale: 0.8, y: 20 }}
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1, type: "spring", duration: 0.6 }}
            whileHover={{ y: -8, scale: 1.03 }}
            className="relative overflow-hidden rounded-2xl p-6 text-center"
            style={{
              background: 'var(--lootbox-bg-card)',
              border: '2px solid var(--lootbox-border)',
            }}
          >
            {/* Animated background gradient */}
            <motion.div
              animate={{
                opacity: [0.3, 0.6, 0.3],
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                ease: "easeInOut"
              }}
              className="absolute inset-0"
              style={{
                background: `radial-gradient(circle at 50% 50%, ${achievement.color}15, transparent)`,
              }}
            />

            <div className="relative z-10 space-y-3">
              <motion.div
                whileHover={{ rotate: 360, scale: 1.1 }}
                transition={{ duration: 0.6 }}
                className="w-12 h-12 mx-auto rounded-xl flex items-center justify-center"
                style={{
                  background: `${achievement.color}22`,
                }}
              >
                <Icon className="w-6 h-6" style={{ color: achievement.color }} />
              </motion.div>
              
              <motion.h3
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: index * 0.1 + 0.2, type: "spring" }}
                style={{
                  color: 'var(--lootbox-text-primary)',
                  fontSize: '1.75rem',
                  fontWeight: 900
                }}
              >
                {achievement.value}
              </motion.h3>
              
              <p style={{
                color: 'var(--lootbox-text-secondary)',
                fontSize: '0.875rem',
                fontWeight: 600
              }}>
                {achievement.label}
              </p>
            </div>
          </motion.div>
        );
      })}
    </motion.div>
  );
}

export function FeatureSpotlight() {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className="relative overflow-hidden rounded-3xl p-12"
      style={{
        background: 'linear-gradient(135deg, #0f172a 0%, #1e293b 100%)',
        border: '2px solid rgba(139, 92, 246, 0.2)',
      }}
    >
      {/* Animated grid pattern */}
      <div 
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage: 'linear-gradient(rgba(139, 92, 246, 0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(139, 92, 246, 0.5) 1px, transparent 1px)',
          backgroundSize: '50px 50px'
        }}
      />

      {/* Glowing orbs */}
      <motion.div
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.3, 0.5, 0.3],
        }}
        transition={{
          duration: 4,
          repeat: Infinity,
          ease: "easeInOut"
        }}
        className="absolute -top-20 -right-20 w-64 h-64 rounded-full"
        style={{
          background: 'radial-gradient(circle, rgba(139, 92, 246, 0.4), transparent)',
          filter: 'blur(60px)'
        }}
      />

      <div className="relative z-10 text-center space-y-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-4"
            style={{
              background: 'rgba(139, 92, 246, 0.2)',
              border: '1px solid rgba(139, 92, 246, 0.3)'
            }}
          >
            <motion.div
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              <Zap className="w-4 h-4 text-yellow-400" />
            </motion.div>
            <span style={{
              color: 'rgba(255, 255, 255, 0.9)',
              fontSize: '0.875rem',
              fontWeight: 700
            }}>
              NEW FEATURE
            </span>
          </div>

          <h2 style={{
            color: 'white',
            fontSize: '2.5rem',
            fontWeight: 900,
            lineHeight: 1.2,
            marginBottom: '16px'
          }}>
            Battle Mode Coming Soon
          </h2>

          <p style={{
            color: 'rgba(255, 255, 255, 0.7)',
            fontSize: '1.125rem',
            maxWidth: '600px',
            margin: '0 auto'
          }}>
            Challenge other players in epic case battles. Winner takes all!
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="flex gap-4 justify-center flex-wrap"
        >
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="px-6 py-3 rounded-xl"
            style={{
              background: 'rgba(139, 92, 246, 0.2)',
              border: '1px solid rgba(139, 92, 246, 0.4)',
              color: 'white',
              fontWeight: 700
            }}
          >
            <Gift className="inline w-5 h-5 mr-2" />
            1v1 Battles
          </motion.div>
          
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="px-6 py-3 rounded-xl"
            style={{
              background: 'rgba(6, 182, 212, 0.2)',
              border: '1px solid rgba(6, 182, 212, 0.4)',
              color: 'white',
              fontWeight: 700
            }}
          >
            <Trophy className="inline w-5 h-5 mr-2" />
            Team Battles
          </motion.div>
          
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="px-6 py-3 rounded-xl"
            style={{
              background: 'rgba(236, 72, 153, 0.2)',
              border: '1px solid rgba(236, 72, 153, 0.4)',
              color: 'white',
              fontWeight: 700
            }}
          >
            <Crown className="inline w-5 h-5 mr-2" />
            Tournaments
          </motion.div>
        </motion.div>
      </div>
    </motion.div>
  );
}

export function SectionDivider() {
  return (
    <div className="relative py-8">
      <motion.div
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1 }}
        className="h-px w-full"
        style={{
          background: 'linear-gradient(90deg, transparent, var(--lootbox-border), transparent)'
        }}
      />
      
      <motion.div
        initial={{ scale: 0, rotate: -180 }}
        whileInView={{ scale: 1, rotate: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.5, type: "spring" }}
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-16 h-16 rounded-full flex items-center justify-center"
        style={{
          background: 'var(--lootbox-bg-card)',
          border: '2px solid var(--lootbox-border)',
        }}
      >
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
        >
          <Star className="w-6 h-6" style={{ color: 'var(--lootbox-blue-primary)' }} />
        </motion.div>
      </motion.div>
    </div>
  );
}