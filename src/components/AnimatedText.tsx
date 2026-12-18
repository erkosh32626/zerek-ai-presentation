import { Fragment } from 'react'
import { motion, useReducedMotion, type Variants } from 'framer-motion'
import { CINEMATIC_EASE } from '../lib/motion'

export type AnimatedTextMode = 'words' | 'blur' | 'gradient' | 'chars' | 'reveal'

interface AnimatedTextProps {
  text: string
  mode?: AnimatedTextMode
  /** Seconds before the first unit starts */
  delay?: number
  /** Seconds between words / characters */
  stagger?: number
  className?: string
  as?: 'h1' | 'h2' | 'h3' | 'p' | 'span'
}

const EASE = CINEMATIC_EASE

function unitVariants(mode: AnimatedTextMode): Variants {
  switch (mode) {
    case 'blur':
      return {
        hidden: { opacity: 0, filter: 'blur(12px)', y: 6 },
        visible: {
          opacity: 1,
          filter: 'blur(0px)',
          y: 0,
          transition: { duration: 0.6, ease: EASE },
          transitionEnd: { filter: 'none' },
        },
      }
    case 'chars':
      return {
        hidden: { opacity: 0, y: '0.28em', rotateX: -35 },
        visible: {
          opacity: 1,
          y: 0,
          rotateX: 0,
          transition: { type: 'spring', stiffness: 320, damping: 24 },
        },
      }
    case 'gradient':
      return {
        hidden: { opacity: 0, y: '0.4em', filter: 'blur(8px)' },
        visible: {
          opacity: 1,
          y: 0,
          filter: 'blur(0px)',
          transition: { duration: 0.7, ease: EASE },
          transitionEnd: { filter: 'none' },
        },
      }
    case 'reveal':
      return {
        hidden: { y: '105%' },
        visible: { y: 0, transition: { duration: 0.65, ease: EASE } },
      }
    case 'words':
    default:
      return {
        hidden: { opacity: 0, y: 10 },
        visible: {
          opacity: 1,
          y: 0,
          transition: { duration: 0.45, ease: EASE },
        },
      }
  }
}

/**
 * Accessible text animation. The full string is exposed through `aria-label`
 * while the animated fragments are aria-hidden, and the final state is always
 * fully visible, plain, readable text.
 */
export function AnimatedText({
  text,
  mode = 'words',
  delay = 0.25,
  stagger,
  className = '',
  as = 'span',
}: AnimatedTextProps) {
  const reduce = useReducedMotion()
  const Tag = motion[as] as typeof motion.span

  if (reduce) {
    return <Tag className={className}>{text}</Tag>
  }

  const perUnit =
    stagger ?? (mode === 'chars' ? 0.045 : mode === 'gradient' ? 0.07 : 0.06)
  const splitChars = mode === 'chars' || mode === 'gradient'
  const words = text.split(' ')
  const variants = unitVariants(mode)

  const container: Variants = {
    hidden: {},
    visible: { transition: { staggerChildren: perUnit, delayChildren: delay } },
  }

  return (
    <Tag
      aria-label={text}
      variants={container}
      initial="hidden"
      animate="visible"
      className={className}
    >
      {words.map((word, wi) => (
        <Fragment key={`${word}-${wi}`}>
        <span
          aria-hidden="true"
          className={`inline-block whitespace-nowrap ${
            mode === 'reveal' ? 'overflow-hidden align-bottom' : ''
          }`}
          style={{ perspective: 600 }}
        >
          {splitChars ? (
            Array.from(word).map((char, ci) => (
              <motion.span
                key={`${char}-${ci}`}
                variants={variants}
                className={`inline-block ${mode === 'gradient' ? 'zerek-gradient-text' : ''}`}
              >
                {char}
              </motion.span>
            ))
          ) : (
            <motion.span variants={variants} className="inline-block">
              {word}
            </motion.span>
          )}
        </span>
        {wi < words.length - 1 ? ' ' : ''}
        </Fragment>
      ))}
    </Tag>
  )
}
