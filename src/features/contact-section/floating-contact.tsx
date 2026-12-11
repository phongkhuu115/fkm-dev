'use client';

import { ForwardRefExoticComponent, RefAttributes } from 'react';
import { contactMethods } from './data';
import { LucideProps } from 'lucide-react';
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip';
import { motion } from 'motion/react';

export const FloatingContactMethods = () => {
  const renderContactMethods = (
    method: {
      platform: string;
      icon: ForwardRefExoticComponent<
        Omit<LucideProps, 'ref'> & RefAttributes<SVGSVGElement>
      >;
      value: string;
      href: string;
    },
    index: number,
  ) => {
    return (
      <motion.div
        key={method.platform}
        initial={{ opacity: 0, translateY: '-100%' }}
        whileInView={{ opacity: 1, translateY: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.1 * index, duration: 0.2 }}>
        <Tooltip>
          <TooltipTrigger asChild>
            <a
              href={method.href}
              target='_blank'
              rel='noopener noreferrer'
              aria-label={method.platform}
              className='inline-flex rounded-full bg-tertiary p-2 text-white hover:scale-105 transition-transform'
            >
              <method.icon className='w-4 h-4' aria-hidden />
            </a>
          </TooltipTrigger>
          <TooltipContent side='right' className='z-10'>
            {method.value}
          </TooltipContent>
        </Tooltip>
      </motion.div>
    );
  };

  return (
    <aside
      aria-label="Social links"
      className='fixed top-32 left-2 lg:left-3 space-y-2 hidden sm:flex sm:flex-col sm:items-center z-20 pointer-events-none'
    >
      <div className='flex justify-center pointer-events-none'>
        <motion.div
          initial={{ height: 0 }}
          animate={{ height: 64 }}
          transition={{ duration: 0.5 }}
          className='w-px bg-primary'
        />
      </div>
      <div className='flex flex-col items-center gap-2 pointer-events-auto'>
        {contactMethods.map(renderContactMethods)}
      </div>
    </aside>
  );
};
