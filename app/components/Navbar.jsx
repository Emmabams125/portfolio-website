'use client'
import React, { useEffect, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { assets } from '@/assets/assets'
import { navLinks, profile } from '@/assets/data'
import { IconClose, IconDownload, IconMenu, IconMoon, IconSun } from '@/assets/icons'

const isActive = (pathname, href) => (href === '/' ? pathname === '/' : pathname.startsWith(href))

// The <html> class (set before paint by the script in layout.tsx) is the source of truth,
// so CSS picks the icon and no React state is needed.
const ThemeToggle = () => {
    const toggle = () => {
        const next = !document.documentElement.classList.contains('dark')
        document.documentElement.classList.toggle('dark', next)
        try { localStorage.setItem('theme', next ? 'dark' : 'light') } catch { }
    }

    return (
        <button
            onClick={toggle}
            aria-label='Toggle dark mode'
            className='w-10 h-10 flex items-center justify-center rounded-full text-ink dark:text-white hover:bg-light-hover dark:hover:bg-dark-hover duration-300'
        >
            <IconMoon className='w-5 h-5 dark:hidden' />
            <IconSun className='w-5 h-5 hidden dark:block' />
        </button>
    )
}

const Navbar = () => {
    const pathname = usePathname()
    const [menuOpen, setMenuOpen] = useState(false)
    const [scrolled, setScrolled] = useState(false)

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 10)
        onScroll()
        window.addEventListener('scroll', onScroll, { passive: true })
        return () => window.removeEventListener('scroll', onScroll)
    }, [])

    // Close the mobile menu with Escape
    useEffect(() => {
        if (!menuOpen) return
        const onKey = (e) => e.key === 'Escape' && setMenuOpen(false)
        window.addEventListener('keydown', onKey)
        return () => window.removeEventListener('keydown', onKey)
    }, [menuOpen])

    return (
        <>
            <a href='#main' className='sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:px-4 focus:py-2 focus:rounded-full focus:bg-accent focus:text-ink'>
                Skip to content
            </a>
            <nav
                aria-label='Main'
                className={`w-full fixed top-0 z-50 px-[6%] lg:px-[8%] py-3 flex items-center justify-between duration-300 border-b ${scrolled
                    ? 'bg-white/80 dark:bg-dark-theme/80 backdrop-blur-lg border-gray-200 dark:border-ink-line'
                    : 'border-transparent'}`}
            >
                <Link href='/' aria-label={`${profile.name}, home`} className='relative block h-12 w-28'>
                    <Image src={assets.logo} alt='' fill sizes='112px' className='object-contain invert mix-blend-multiply dark:invert-0 dark:mix-blend-screen' priority />
                </Link>

                <ul className='hidden md:flex items-center gap-1 rounded-full px-2 py-1.5 border border-gray-200 dark:border-ink-line bg-white/60 dark:bg-ink-soft/60 backdrop-blur'>
                    {navLinks.map(({ label, href }) => {
                        const active = isActive(pathname, href)
                        return (
                            <li key={href}>
                                <Link
                                    href={href}
                                    aria-current={active ? 'page' : undefined}
                                    className={`block px-4 py-1.5 rounded-full text-sm duration-300 ${active
                                        ? 'bg-ink text-white dark:bg-white dark:text-ink'
                                        : 'text-gray-600 dark:text-white/70 hover:text-ink dark:hover:text-white'}`}
                                >
                                    {label}
                                </Link>
                            </li>
                        )
                    })}
                </ul>

                <div className='flex items-center gap-2'>
                    <ThemeToggle />
                    <a
                        href={profile.resumeUrl}
                        download
                        className='hidden lg:inline-flex items-center gap-2 px-5 py-2 rounded-full bg-ink text-white dark:bg-white dark:text-ink text-sm font-medium hover:-translate-y-0.5 hover:shadow-accent duration-300'
                    >
                        Resume <IconDownload className='w-4 h-4' />
                    </a>
                    <button
                        className='md:hidden w-10 h-10 flex items-center justify-center text-ink dark:text-white'
                        onClick={() => setMenuOpen(true)}
                        aria-label='Open menu'
                        aria-expanded={menuOpen}
                        aria-controls='mobile-menu'
                    >
                        <IconMenu className='w-6 h-6' />
                    </button>
                </div>
            </nav>

            {/* Mobile menu */}
            <div
                className={`md:hidden fixed inset-0 z-50 bg-ink/40 duration-300 ${menuOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
                onClick={() => setMenuOpen(false)}
                aria-hidden='true'
            />
            <div
                id='mobile-menu'
                inert={!menuOpen}
                className={`md:hidden fixed right-0 top-0 bottom-0 z-50 w-72 bg-white dark:bg-ink-soft shadow-xl py-20 px-8 duration-300 ${menuOpen ? 'translate-x-0' : 'translate-x-full'}`}
            >
                <button className='absolute right-6 top-5 w-10 h-10 flex items-center justify-center text-ink dark:text-white' onClick={() => setMenuOpen(false)} aria-label='Close menu'>
                    <IconClose className='w-6 h-6' />
                </button>
                <ul className='flex flex-col gap-2'>
                    {navLinks.map(({ label, href }) => {
                        const active = isActive(pathname, href)
                        return (
                            <li key={href}>
                                <Link
                                    href={href}
                                    onClick={() => setMenuOpen(false)}
                                    aria-current={active ? 'page' : undefined}
                                    className={`block font-ovo text-2xl py-2 ${active ? 'text-ink dark:text-white' : 'text-gray-500 dark:text-white/60'}`}
                                >
                                    {label}
                                </Link>
                            </li>
                        )
                    })}
                </ul>
                <a href={profile.resumeUrl} download className='mt-8 inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-ink text-white dark:bg-white dark:text-ink text-sm font-medium'>
                    Download resume <IconDownload className='w-4 h-4' />
                </a>
            </div>
        </>
    )
}

export default Navbar
