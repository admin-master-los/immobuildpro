import { ReactNode } from 'react';
import { motion, Variants } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { animationVariants, AnimationType, staggerContainer, gridStaggerContainer } from '@/hooks/useScrollAnimation';

interface AnimatedSectionProps {
  children: ReactNode;
  className?: string;
  animation?: AnimationType;
  delay?: number;
  stagger?: boolean;
  gridStagger?: boolean;
}

export const AnimatedSection = ({
  children,
  className = '',
  animation = 'fadeUp',
  delay = 0,
  stagger = false,
  gridStagger = false
}: AnimatedSectionProps) => {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.15 });

  const variants = stagger 
    ? staggerContainer 
    : gridStagger 
      ? gridStaggerContainer 
      : animationVariants[animation];

  return (
    <motion.div
      ref={ref}
      initial="hidden"
      animate={isInView ? 'visible' : 'hidden'}
      variants={variants}
      className={className}
      style={{ transitionDelay: `${delay}s` }}
    >
      {children}
    </motion.div>
  );
};

interface AnimatedItemProps {
  children: ReactNode;
  className?: string;
  animation?: AnimationType;
}

export const AnimatedItem = ({
  children,
  className = '',
  animation = 'fadeUpStagger'
}: AnimatedItemProps) => {
  return (
    <motion.div
      variants={animationVariants[animation]}
      className={className}
    >
      {children}
    </motion.div>
  );
};

// Animated heading component
interface AnimatedHeadingProps {
  children: ReactNode;
  className?: string;
  as?: 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6';
}

export const AnimatedHeading = ({
  children,
  className = '',
  as = 'h2'
}: AnimatedHeadingProps) => {
  const ref = useRef<HTMLHeadingElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.5 });
  const Tag = motion[as];

  return (
    <Tag
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
      transition={{ duration: 0.8, ease: [0.25, 0.4, 0.25, 1] }}
      className={className}
    >
      {children}
    </Tag>
  );
};

// Animated text paragraph
export const AnimatedText = ({
  children,
  className = '',
  delay = 0.2
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) => {
  const ref = useRef<HTMLParagraphElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.5 });

  return (
    <motion.p
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
      transition={{ duration: 0.6, ease: 'easeOut', delay }}
      className={className}
    >
      {children}
    </motion.p>
  );
};

export default AnimatedSection;
