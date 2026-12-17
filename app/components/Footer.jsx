'use client'
import React from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { contactInfo, navLinks, profile } from '@/assets/data'
import { IconGitHub, IconLinkedIn, IconMail, IconX } from '@/assets/icons'
import { ButtonLink, Reveal } from './ui'

export const socials = [
    { label: 'GitHub', href: contactInfo.github, Icon: IconGitHub },
    { label: 'LinkedIn', href: contactInfo.linkedin, Icon: IconLinkedIn },
    { label: 'X (Twitter)', href: contactInfo.x, Icon: IconX },
]

const Footer = () => {
    const pathname = usePathname()

    return (
        <footer className='w-full bg-ink text-white px-[6%] lg:px-[10%] pt-20 pb-8'>
            {/* The contact page already is the call to action */}
            {pathname !== '/contact' && (
                <Reveal className='max-w-6xl mx-auto flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-16 mb-12 border-b border-white/10'>
                    <div>
                        <p className='text-xs font-semibold tracking-[0.2em] uppercase text-accent mb-4'>Have a project in mind?</p>
                        <h2 className='font-ovo text-4xl sm:text-6xl leading-tight max-w-2xl'>Let&apos;s build something people love to use.</h2>
                    </div>
                    <ButtonLink href='/contact' variant='accent' className='self-start lg:self-auto whitespace-nowrap'>Start a conversation</ButtonLink>
                </Reveal>
            )}

            <div className='max-w-6xl mx-auto grid sm:grid-cols-[1fr_auto_auto] gap-10 pb-12'>
                <div>
                    <p className='font-ovo text-2xl mb-2'>{profile.name}</p>
                    <p className='text-sm text-white/60 max-w-xs'>{profile.role}. Flutter, Node.js and Next.js.</p>
                    <a href={`mailto:${contactInfo.email}`} className='mt-4 inline-flex items-center gap-2 text-sm text-white/80 hover:text-accent duration-300'>
                        <IconMail className='w-4 h-4' /> {contactInfo.email}
                    </a>
                </div>

                <nav aria-label='Footer'>
                    <p className='text-xs font-semibold tracking-[0.2em] uppercase text-white/40 mb-4'>Pages</p>
                    <ul className='grid grid-cols-2 gap-x-8 gap-y-2 text-sm text-white/70'>
                        {navLinks.map(({ label, href }) => (
                            <li key={href}><Link href={href} className='hover:text-white duration-300'>{label}</Link></li>
                        ))}
                    </ul>
                </nav>

                <div>
                    <p className='text-xs font-semibold tracking-[0.2em] uppercase text-white/40 mb-4'>Elsewhere</p>
                    <ul className='flex gap-3'>
                        {socials.map(({ label, href, Icon }) => (
                            <li key={label}>
                                <a
                                    href={href}
                                    target='_blank'
                                    rel='noopener noreferrer'
                                    aria-label={label}
                                    className='w-10 h-10 flex items-center justify-center rounded-full border border-white/15 text-white/80 hover:bg-accent hover:text-ink hover:border-accent duration-300'
                                >
                                    <Icon className='w-4 h-4' />
                                </a>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>

            <div className='max-w-6xl mx-auto border-t border-white/10 pt-6 flex flex-col sm:flex-row justify-between gap-2 text-sm text-white/50'>
                <p>&copy; {new Date().getFullYear()} {profile.name}. All rights reserved.</p>
                <p>Built with Next.js &amp; Tailwind CSS</p>
            </div>
        </footer>
    )
}

export default Footer
