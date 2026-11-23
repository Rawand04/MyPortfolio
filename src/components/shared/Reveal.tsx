import { motion, type HTMLMotionProps } from "motion/react";

type Props = HTMLMotionProps<"div">;

const Reveal = ({ children, ...props }: Props) => (
  <motion.div
    initial={{ opacity: 0, y: -50 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.15 }}
    transition={{ duration: 0.6, ease: "easeOut" }}
    {...props}
  >
    {children}
  </motion.div>
);

export default Reveal;
