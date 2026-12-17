'use client'
import React from 'react'
import Link from 'next/link'
import { motion } from 'motion/react'
import { IconArrowRight } from '@/assets/icons'

// Shared card hover: lift + hard offset shadow
export const cardHover =
    'hover:-translate-y-1 hover:border-ink hover:shadow-black dark:hover:border-white dark:hover:shadow-white duration-500'

export const cardBase = 'bg-white dark:bg-ink-soft border border-gray-200 dark:border-ink-line rounded-2xl'

// Fade/slide an element in the first time it scrolls into view
export const Reveal = ({ as = 'div', delay = 0, y = 20, className, children, ...rest }) => {
    const Component = motion[as]
    return (
        <Component
            initial={{ opacity: 0, y }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.6, delay }}
            className={className}
            {...rest}
        >
            {children}
        </Component>
    )
}

export const Eyebrow = ({ children, className = '' }) => (
    <p className={`text-xs font-semibold tracking-[0.2em] uppercase text-gray-500 dark:text-white/60 ${className}`}>
        {children}
    </p>
)

export const SectionHeading = ({ eyebrow, title, children, center = false, className = '' }) => (
    <div className={`mb-12 ${center ? 'text-center mx-auto flex flex-col items-center' : ''} ${className}`}>
        <Reveal delay={0.05}><Eyebrow>{eyebrow}</Eyebrow></Reveal>
        <Reveal as='h2' delay={0.1} className='mt-3 font-ovo text-4xl sm:text-5xl leading-tight text-ink dark:text-white'>
            {title}
        </Reveal>
        {children && (
            <Reveal delay={0.2} className='mt-4 max-w-2xl text-gray-600 dark:text-white/70'>
                {children}
            </Reveal>
        )}
    </div>
)

// Banner at the top of every inner page
export const PageHero = ({ eyebrow, title, children }) => (
    <section className='w-full pt-40 pb-16 px-[6%] lg:px-[10%] border-b border-gray-200 dark:border-ink-line'>
        <div className='max-w-6xl mx-auto'>
            <motion.div initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 0.4 }}>
                <Eyebrow>{eyebrow}</Eyebrow>
            </motion.div>
            <motion.h1
                initial={{ y: 30, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.7, delay: 0.1 }}
                className='mt-4 font-ovo text-4xl sm:text-6xl leading-tight max-w-4xl text-ink dark:text-white'
            >
                {title}
            </motion.h1>
            {children && (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.6, delay: 0.3 }}
                    className='mt-6 max-w-2xl text-lg text-gray-600 dark:text-white/70'
                >
                    {children}
                </motion.div>
            )}
        </div>
    </section>
)

export const Section = ({ id, muted = false, className = '', children }) => (
    <section
        id={id}
        className={`w-full px-[6%] lg:px-[10%] py-24 scroll-mt-20 ${muted ? 'bg-stone-50 dark:bg-ink-soft/40' : ''} ${className}`}
    >
        <div className='max-w-6xl mx-auto'>{children}</div>
    </section>
)

const buttonStyles = {
    primary: 'bg-ink text-white dark:bg-white dark:text-ink hover:shadow-accent',
    outline: 'border border-gray-300 dark:border-white/30 text-ink dark:text-white hover:border-ink dark:hover:border-white hover:shadow-black dark:hover:shadow-white',
    accent: 'bg-accent text-ink hover:bg-accent-dark hover:shadow-black dark:hover:shadow-white',
}

export const ButtonLink = ({ href, children, variant = 'primary', external = false, icon, className = '', ...rest }) => {
    const cls = `group inline-flex items-center gap-2 px-7 py-3 rounded-full text-sm font-medium hover:-translate-y-0.5 duration-300 ${buttonStyles[variant]} ${className}`
    const content = (
        <>
            {children}
            {icon ?? <IconArrowRight className='w-4 h-4 group-hover:translate-x-1 duration-300' />}
        </>
    )
    if (external) {
        return <a href={href} target='_blank' rel='noopener noreferrer' className={cls} {...rest}>{content}</a>
    }
    if (rest.download !== undefined || href.endsWith('.pdf')) {
        return <a href={href} className={cls} {...rest}>{content}</a>
    }
    return <Link href={href} className={cls} {...rest}>{content}</Link>
}

export const Tag = ({ children }) => (
    <span className='text-xs text-gray-700 dark:text-white/80 border border-gray-200 dark:border-ink-line rounded-full px-3 py-1'>
        {children}
    </span>
)

export const Bullet = ({ children }) => (
    <li className='flex gap-3'>
        <span className='mt-3 w-1.5 h-1.5 rounded-full shrink-0 bg-accent-dark' aria-hidden='true' />
        <span>{children}</span>
    </li>
)
