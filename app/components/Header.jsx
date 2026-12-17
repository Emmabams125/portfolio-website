'use client'
import React from 'react'
import Image from 'next/image'
import { motion } from 'motion/react'
import { assets } from '@/assets/assets'
import { highlights, profile } from '@/assets/data'
import { IconDownload, IconPin } from '@/assets/icons'
import { ButtonLink } from './ui'

const fadeUp = (delay) => ({
    initial: { y: 24, opacity: 0 },
    animate: { y: 0, opacity: 1 },
    transition: { duration: 0.6, delay },
})

const Header = () => (
    <section id='top' className='relative w-full overflow-hidden pt-36 sm:pt-40 pb-20 px-[6%] lg:px-[10%]'>
        {/* soft background accents */}
        <div className='absolute -top-40 -right-40 w-[32rem] h-[32rem] rounded-full bg-accent/25 dark:bg-accent/10 blur-3xl -z-10' aria-hidden='true' />
        <div
            className='absolute inset-0 -z-20 opacity-[0.35] dark:opacity-[0.15] [background-image:radial-gradient(#d4d4d8_1px,transparent_1px)] [background-size:22px_22px] [mask-image:linear-gradient(to_bottom,black,transparent)]'
            aria-hidden='true'
        />

        <div className='max-w-6xl mx-auto grid lg:grid-cols-[1.25fr_1fr] gap-14 items-center'>
            <div>

                <motion.h1 {...fadeUp(0.2)} className='font-ovo text-5xl sm:text-6xl lg:text-7xl leading-[1.05] text-ink dark:text-white'>
                    {profile.name.split(' ')[0]} builds apps <span className='relative whitespace-nowrap'>
                        <span className='relative z-10'>people use.</span>
                        <span className='absolute left-0 right-0 bottom-1 sm:bottom-2 h-3 sm:h-4 bg-accent -z-0 -rotate-1' aria-hidden='true' />
                    </span>
                </motion.h1>

                <motion.p {...fadeUp(0.35)} className='mt-6 text-lg text-gray-600 dark:text-white/70 max-w-xl leading-relaxed'>
                    I&apos;m <strong className='font-semibold text-ink dark:text-white'>{profile.name}</strong>, a {profile.role.toLowerCase()} specialising in {profile.specialties.join(', ')}. {profile.tagline}
                </motion.p>

                <motion.p {...fadeUp(0.45)} className='mt-4 inline-flex items-center gap-2 text-sm text-gray-500 dark:text-white/60'>
                    <IconPin className='w-4 h-4' /> {profile.location}
                </motion.p>

                <motion.div {...fadeUp(0.55)} className='mt-8 flex flex-wrap items-center gap-4'>
                    <ButtonLink href='/projects'>View my work</ButtonLink>
                    <ButtonLink href={profile.resumeUrl} download={profile.resumeFileName} variant='outline' icon={<IconDownload className='w-4 h-4' />}>
                        Download CV
                    </ButtonLink>
                </motion.div>

                <motion.dl {...fadeUp(0.7)} className='mt-12 grid grid-cols-1 sm:grid-cols-3 gap-6 border-t border-gray-200 dark:border-ink-line pt-8'>
                    {highlights.map(({ value, label }) => (
                        <div key={label}>
                            <dt className='sr-only'>{label}</dt>
                            <dd className='font-ovo text-2xl text-ink dark:text-white'>{value}</dd>
                            <dd className='text-sm text-gray-500 dark:text-white/60 leading-snug mt-1'>{label}</dd>
                        </div>
                    ))}
                </motion.dl>
            </div>

            <motion.div
                initial={{ opacity: 0, scale: 0.94 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className='relative mx-auto w-full max-w-sm'
            >
                <div className='absolute inset-0 translate-x-4 translate-y-4 rounded-[2rem] bg-accent' aria-hidden='true' />
                <Image
                    src={assets.profile_img}
                    alt={`Portrait of ${profile.name}`}
                    priority
                    sizes='(min-width: 1024px) 384px, 90vw'
                    className='relative w-full h-auto rounded-[2rem] border border-ink dark:border-white/20 object-cover'
                />
                <div className='absolute -left-6 bottom-8 bg-white dark:bg-ink-soft border border-gray-200 dark:border-ink-line rounded-2xl px-4 py-3 shadow-lg'>
                    <p className='text-xs text-gray-500 dark:text-white/60'>Currently</p>
                    <p className='text-sm font-medium text-ink dark:text-white'>Flutter Developer @ Middleman</p>
                </div>
            </motion.div>
        </div>
    </section>
)

export default Header
