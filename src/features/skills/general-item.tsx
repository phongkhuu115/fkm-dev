"use client"

import { Badge } from '@/components/ui/badge';
import { motion, useReducedMotion } from 'motion/react';

export const GeneralItem = (props: { language: string, index: number }) => {
  const { language, index } = props;
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      initial={reduceMotion ? false : { opacity: 0, translateX: -24 }}
      whileInView={{ opacity: 1, translateX: 0 }}
      viewport={{ once: true }}
      transition={{
        delay: reduceMotion ? 0 : 0.12 * index,
        duration: reduceMotion ? 0 : 0.4
      }}
      className="snap-start shrink-0"
    >
      <Badge
        variant={'outline'}
        className='bg-tertiary/50 border-tertiary text-white text-[16px] whitespace-nowrap h-auto'>
        {language}
      </Badge>
    </motion.div>
  );
};
