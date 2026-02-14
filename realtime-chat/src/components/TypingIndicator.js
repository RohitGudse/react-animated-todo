import { motion } from "framer-motion";

export default function TypingIndicator() {
  return (
    <motion.div
      animate={{ opacity: [0,1,0] }}
      transition={{ repeat: Infinity, duration: 1.5 }}
    >
      typing...
    </motion.div>
  );
}
