import { motion, useTransform } from 'framer-motion';

export default function ScrollStage({ progress, enter, exit, children, className = '', zIndex = 20 }) {
  const opacity = useTransform(progress, [enter[0], enter[1], exit[0], exit[1]], [0, 1, 1, 0]);
  const y = useTransform(progress, [enter[0], exit[1]], [24, -22]);

  return (
    <motion.div
      className={`pointer-events-none absolute inset-0 ${className}`}
      style={{ opacity, y, zIndex }}
    >
      {children}
    </motion.div>
  );
}
