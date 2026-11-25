import { useState } from "react";
import { motion, type HTMLMotionProps } from "motion/react";

type Props = HTMLMotionProps<"div"> & {
  amount?: number;
};

const Reveal = ({
  amount = 0.5,
  children,
  onAnimationComplete,
  ...props
}: Props) => {
  const [complete, setComplete] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: -50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount }}
      transition={{ duration: 0.2, ease: "easeOut" }}
      data-reveal-complete={complete ? "true" : "false"}
      onAnimationComplete={(definition) => {
        setComplete(true);
        onAnimationComplete?.(definition);
      }}
      {...props}
    >
      {children}
    </motion.div>
  );
};

export default Reveal;
