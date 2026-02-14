import { motion } from "framer-motion";

export default function MessageList({ messages }) {
  return (
    <div>
      {messages.map((msg, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
        >
          {msg.text}
        </motion.div>
      ))}
    </div>
  );
}
