import { useMemo } from "react";
import { motion, AnimatePresence } from "motion/react";

interface Stakeholder {
  id: string;
  name: string;
  zone: 'direct' | 'indirect';
  angle: number;
  radius: number;
  floatOffset: { x: number; y: number };
}

interface StakeholderMapProps {
  isActive: boolean;
  setIsActive: (active: boolean) => void;
}

export function StakeholderMap({ isActive, setIsActive }: StakeholderMapProps) {
  // Define stakeholders for each zone based on the image
  const stakeholders = useMemo<Stakeholder[]>(() => {
    const directStakeholders = [
      "Airport Employees",
      "Airport Operators",
      "Retailers",
      "Airlines",
      "Passengers",
      "Concessionaires"
    ];

    const indirectStakeholders = [
      "Local residents",
      "Logistic companies",
      "Local businesses",
      "Tourism boards",
      "Transport providers",
      "Regulatory bodies",
      "Government"
    ];

    // Stakeholders that should be placed closer to the main button
    const closeToButton = new Set([
      "Passengers",
      "Airport Operators",
      "Concessionaires",
      "Airport Employees",
      "Retailers"
    ]);

    // Indirect stakeholders that should be placed between inner and outer circles
    const betweenCircles = new Set([
      "Local businesses",
      "Logistic companies",
      "Local residents",
      "Government"
    ]);

    const allStakeholders: Stakeholder[] = [];

    // Direct involvement zone (inner circle) - offset from exact ring position
    directStakeholders.forEach((name, i) => {
      const angle = (i / directStakeholders.length) * 2 * Math.PI;
      
      // Determine radius based on whether stakeholder should be close to button
      let baseRadius: number;
      let radiusOffset: number;
      
      if (closeToButton.has(name)) {
        // Place closer to button (between button and inner ring)
        baseRadius = 120;
        radiusOffset = (i % 2 === 0 ? 10 : -10);
      } else {
        // Place near inner ring
        baseRadius = 200;
        radiusOffset = (i % 2 === 0 ? 15 : -15);
      }
      
      allStakeholders.push({
        id: `direct-${i}`,
        name,
        zone: 'direct',
        angle,
        radius: baseRadius + radiusOffset,
        floatOffset: {
          x: Math.random() * 4 - 2,
          y: Math.random() * 4 - 2
        }
      });
    });

    // Indirect involvement zone (outer circle) - offset from exact ring position
    indirectStakeholders.forEach((name, i) => {
      const angle = (i / indirectStakeholders.length) * 2 * Math.PI;
      
      let baseRadius: number;
      let radiusOffset: number;
      
      if (betweenCircles.has(name)) {
        // Place between inner and outer circles
        baseRadius = 290;
        radiusOffset = (i % 2 === 0 ? 15 : -15);
      } else {
        // Place on inner side of outer circle
        baseRadius = 380;
        radiusOffset = (i % 2 === 0 ? 15 : -15);
      }
      
      allStakeholders.push({
        id: `indirect-${i}`,
        name,
        zone: 'indirect',
        angle,
        radius: baseRadius + radiusOffset,
        floatOffset: {
          x: Math.random() * 4 - 2,
          y: Math.random() * 4 - 2
        }
      });
    });

    return allStakeholders;
  }, []);

  return (
    <div className="relative w-full min-w-[800px] md:min-w-0 h-full flex items-center justify-center">
      {/* Central Airport Button - Glassy Style */}
      <div className="relative z-30">
        <motion.button
          className="relative backdrop-blur-xl bg-white/10 border border-white/20 shadow-2xl shadow-pink-500/20 rounded-[42px] px-6 py-4 md:px-8 md:py-6 cursor-pointer transition-all duration-300 hover:bg-white/20 hover:border-pink-400 hover:shadow-pink-500/40"
          onClick={() => setIsActive(!isActive)}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          {/* Gradient overlay */}
          <div className="absolute inset-0 bg-gradient-to-br from-white/10 via-transparent to-pink-500/5 rounded-[42px] pointer-events-none" />
          
          {/* Inner glow */}
          <div className="absolute inset-0 rounded-[42px] shadow-inner shadow-white/10 pointer-events-none" />
          
          <span className="relative text-xl md:text-2xl font-semibold text-white drop-shadow-lg tracking-tight">
            Airport
          </span>
        </motion.button>
      </div>

      {/* Orbital Rings and Stakeholders Container */}
      <AnimatePresence>
        {isActive && (
          <>
            {/* Direct Involvement Ring (Inner) - Cream */}
            <motion.div
              className="absolute rounded-full pointer-events-none z-10 left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] md:w-[400px] md:h-[400px]"
              style={{
                border: '2px solid rgba(255, 245, 220, 0.4)',
                boxShadow: '0 0 40px rgba(255, 245, 220, 0.2)'
              }}
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0 }}
              transition={{ duration: 1.2, ease: "easeOut" }}
            >
              {/* Label for Direct Involvement */}
              <div className="absolute -top-8 left-1/2 -translate-x-1/2 text-amber-100/30 font-bold text-sm md:text-lg tracking-wide">
                Direct involvement
              </div>
            </motion.div>

            {/* Indirect Involvement Ring (Outer) */}
            <motion.div
              className="absolute rounded-full pointer-events-none z-10 left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] md:w-[800px] md:h-[800px]"
              style={{
                border: '2px solid rgba(236, 72, 153, 0.3)',
                boxShadow: '0 0 40px rgba(236, 72, 153, 0.15)'
              }}
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0 }}
              transition={{ duration: 1.2, ease: "easeOut", delay: 0.15 }}
            >
              {/* Label for Indirect Involvement */}
              <div className="absolute -top-12 left-1/2 -translate-x-1/2 text-pink-400/30 font-bold text-sm md:text-lg tracking-wide">
                Indirect involvement
              </div>
            </motion.div>

            {/* Stakeholders - Fixed positions with subtle floating */}
            <div className="absolute z-20 pointer-events-none left-1/2 top-1/2 scale-[0.65] md:scale-100 origin-center">
              {stakeholders.map((stakeholder) => {
                // Calculate fixed anchor position
                const anchorX = Math.cos(stakeholder.angle) * stakeholder.radius;
                const anchorY = Math.sin(stakeholder.angle) * stakeholder.radius;

                // Create unique floating animation for each stakeholder
                const floatDuration = 8 + Math.random() * 4; // 8-12 seconds
                const floatRadius = 3; // Small movement radius

                return (
                  <motion.div
                    key={stakeholder.id}
                    className="absolute pointer-events-auto"
                    initial={{
                      x: 0,
                      y: 0,
                      opacity: 0,
                      scale: 0
                    }}
                    animate={{
                      x: anchorX,
                      y: anchorY,
                      opacity: 1,
                      scale: 1
                    }}
                    exit={{
                      opacity: 0,
                      scale: 0,
                      transition: { duration: 0.8 }
                    }}
                    transition={{
                      duration: 1.5,
                      delay: stakeholder.zone === 'direct' ? 0.3 : 0.6,
                      ease: "easeOut",
                      type: "spring",
                      damping: 25,
                      stiffness: 200,
                      opacity: {
                        duration: 1.2,
                        delay: 0.02
                      }
                    }}
                  >
                    {/* Stakeholder label with subtle floating micro-movement */}
                    <motion.div
                      className={`px-3 py-2 md:px-5 md:py-3 rounded-full shadow-xl whitespace-nowrap text-sm md:text-base font-medium backdrop-blur-md border transition-all duration-300 cursor-pointer ${
                        stakeholder.zone === 'direct'
                          ? 'bg-amber-50/15 text-amber-50 border-amber-200/40 shadow-amber-200/20 hover:border-amber-200/60 hover:shadow-amber-200/40'
                          : 'bg-pink-500/15 text-pink-100 border-pink-400/30 shadow-pink-500/20 hover:border-pink-400 hover:shadow-pink-400/40'
                      }`}
                      style={{
                        transform: 'translate(-50%, -50%)'
                      }}
                      animate={{
                        x: [
                          stakeholder.floatOffset.x,
                          stakeholder.floatOffset.x + floatRadius,
                          stakeholder.floatOffset.x - floatRadius,
                          stakeholder.floatOffset.x
                        ],
                        y: [
                          stakeholder.floatOffset.y,
                          stakeholder.floatOffset.y - floatRadius,
                          stakeholder.floatOffset.y + floatRadius,
                          stakeholder.floatOffset.y
                        ]
                      }}
                      transition={{
                        duration: floatDuration,
                        repeat: Infinity,
                        ease: "easeInOut"
                      }}
                    >
                      {stakeholder.name}
                    </motion.div>
                  </motion.div>
                );
              })}
            </div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}