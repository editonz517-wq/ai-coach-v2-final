import { motion } from "framer-motion";

export const CrystalAnimation = () => {
  return (
    <div className="relative w-44 h-44 mx-auto">
      {/* Main crystal core with rotation */}
      <motion.div 
        className="absolute inset-0 animate-crystal-rotate"
        animate={{
          rotate: 360,
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: "linear"
        }}
      >
        {/* Crystal core with pulse */}
        <motion.div 
          className="w-full h-full rounded-full relative"
          style={{
            background: "radial-gradient(circle, hsl(var(--primary)) 0%, transparent 70%)",
          }}
          animate={{
            scale: [1, 1.1, 1],
            opacity: [0.8, 1, 0.8],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        >
          {/* Inner glow */}
          <div className="absolute inset-0 rounded-full bg-gradient-to-br from-primary/30 to-accent/30 blur-xl" />
        </motion.div>
      </motion.div>

      {/* Expanding rings */}
      {[0, 1, 2].map((i) => (
        <motion.div
          key={i}
          className="absolute top-1/2 left-1/2 rounded-full border-2 border-primary/40"
          style={{
            width: `${100 - i * 20}%`,
            height: `${100 - i * 20}%`,
          }}
          animate={{
            scale: [0.5, 1.5],
            opacity: [0, 0.6, 0],
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
            ease: "easeOut",
            delay: i * 1,
          }}
        />
      ))}

      {/* Orbital particles */}
      {[...Array(6)].map((_, i) => (
        <motion.div
          key={`particle-${i}`}
          className="absolute w-2 h-2 rounded-full bg-primary/60"
          style={{
            top: "50%",
            left: "50%",
          }}
          animate={{
            rotate: 360,
          }}
          transition={{
            duration: 8 + i * 2,
            repeat: Infinity,
            ease: "linear",
          }}
        >
          <motion.div
            className="w-2 h-2 rounded-full bg-primary shadow-lg shadow-primary/50"
            style={{
              transform: `translateX(${60 + i * 8}px)`,
            }}
            animate={{
              scale: [0.8, 1.2, 0.8],
              opacity: [0.6, 1, 0.6],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: "easeInOut",
              delay: i * 0.3,
            }}
          />
        </motion.div>
      ))}
    </div>
  );
};
