'use client';

import { motion, useReducedMotion } from 'motion/react';
import { ReactNode } from 'react';

export const ShowOnEnterView = (props: { children: ReactNode }) => {
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      initial={reduceMotion ? false : { opacity: 0, translateY: -16 }}
      whileInView={{ opacity: 1, translateY: 0 }}
      viewport={{ once: true }}
      transition={{ duration: reduceMotion ? 0 : 0.45 }}
    >
      {props.children}
    </motion.div>
  );
};
