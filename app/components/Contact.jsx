'use client'
import React, { useState } from 'react'
import { contactInfo, profile } from '@/assets/data'
import { IconArrowRight, IconCheck, IconCopy, IconMail, IconPin } from '@/assets/icons'
import { socials } from './Footer'
import { PageHero, Reveal, Section, cardBase } from './ui'

const inputClass =
    'w-full px-4 py-3 outline-none rounded-xl border border-gray-300 dark:border-ink-line bg-white dark:bg-dark-hover text-ink dark:text-white placeholder:text-gray-400 dark:placeholder:text-white/40 focus:border-ink dark:focus:border-white focus:ring-2 focus:ring-accent/60 duration-300'

const ContactForm = () => {
    const [status, setStatus] = useState({ state: 'idle', message: '' })

    const onSubmit = async (event) => {
        event.preventDefault()
        const form = event.currentTarget
        setStatus({ state: 'sending', message: '' })

        const formData = new FormData(form)
        formData.append('access_key', contactInfo.web3formsKey)
        formData.append('subject', `New portfolio message from ${formData.get('name')}`)

        try {
            const response = await fetch('https://api.web3forms.com/submit', { method: 'POST', body: formData })
            const data = await response.json()
            if (data.success) {
                setStatus({ state: 'success', message: 'Thanks! Your message was sent. I’ll reply within a day or two.' })
                form.reset()
            } else {
                setStatus({ state: 'error', message: data.message || 'Something went wrong. Please try again or email me directly.' })
            }
        } catch {
            setStatus({ state: 'error', message: 'Network error. Please try again or email me directly.' })
        }
    }

    const statusColor = { success: 'text-green-700 dark:text-green-400', error: 'text-red-600 dark:text-red-400' }[status.state]

    return (
        <form onSubmit={onSubmit} className={`${cardBase} p-6 sm:p-10`}>
            <h2 className='font-ovo text-3xl text-ink dark:text-white mb-8'>Send a message</h2>
            <div className='grid sm:grid-cols-2 gap-5 mb-5'>
                <label className='block'>
                    <span className='block text-sm font-medium text-ink dark:text-white mb-1.5'>Name</span>
                    <input type='text' name='name' autoComplete='name' placeholder='Your name' required className={inputClass} />
                </label>
                <label className='block'>
                    <span className='block text-sm font-medium text-ink dark:text-white mb-1.5'>Email</span>
                    <input type='email' name='email' autoComplete='email' placeholder='you@company.com' required className={inputClass} />
                </label>
            </div>
            <label className='block mb-6'>
                <span className='block text-sm font-medium text-ink dark:text-white mb-1.5'>Message</span>
                <textarea name='message' rows={6} placeholder='Tell me about the role or project…' required className={`${inputClass} resize-y`} />
            </label>

            {/* Honeypot field that Web3Forms uses to filter spam bots */}
            <input type='checkbox' name='botcheck' className='hidden' tabIndex={-1} autoComplete='off' />

            <div className='flex flex-col sm:flex-row sm:items-center gap-4'>
                <button
                    type='submit'
                    disabled={status.state === 'sending'}
                    className='group inline-flex items-center justify-center gap-2 px-8 py-3 rounded-full bg-ink text-white dark:bg-white dark:text-ink text-sm font-medium hover:-translate-y-0.5 hover:shadow-accent duration-300 disabled:opacity-60 disabled:pointer-events-none'
                >
                    {status.state === 'sending' ? 'Sending…' : 'Send message'}
                    <IconArrowRight className='w-4 h-4 group-hover:translate-x-1 duration-300' />
                </button>
                <p role='status' aria-live='polite' className={`text-sm ${statusColor ?? ''}`}>{status.message}</p>
            </div>
        </form>
    )
}

const CopyEmail = () => {
    const [copied, setCopied] = useState(false)
    const copy = async () => {
        try {
            await navigator.clipboard.writeText(contactInfo.email)
            setCopied(true)
            setTimeout(() => setCopied(false), 2000)
        } catch { }
    }
    return (
        <button onClick={copy} aria-label='Copy email address' className='w-9 h-9 flex items-center justify-center rounded-full border border-gray-200 dark:border-ink-line text-gray-600 dark:text-white/70 hover:text-ink dark:hover:text-white duration-300'>
            {copied ? <IconCheck className='w-4 h-4' /> : <IconCopy className='w-4 h-4' />}
        </button>
    )
}

const Contact = () => (
    <>
        <PageHero eyebrow='Contact' title='Let’s talk about your next product'>
            <p>Hiring for a Flutter or full-stack role, or need an app built? Send a message and I&apos;ll get back to you quickly.</p>
        </PageHero>

        <Section>
            <div className='grid lg:grid-cols-[1fr_1.6fr] gap-10 items-start'>
                <Reveal className='flex flex-col gap-6'>
                    <div className={`${cardBase} p-6`}>
                        <p className='text-xs font-semibold tracking-[0.15em] uppercase text-gray-500 dark:text-white/50 mb-3'>Email</p>
                        <div className='flex items-center justify-between gap-3'>
                            <a href={`mailto:${contactInfo.email}`} className='inline-flex items-center gap-2 text-ink dark:text-white font-medium break-all hover:underline underline-offset-4'>
                                <IconMail className='w-5 h-5 shrink-0' /> {contactInfo.email}
                            </a>
                            <CopyEmail />
                        </div>
                    </div>
                    <div className={`${cardBase} p-6`}>
                        <p className='text-xs font-semibold tracking-[0.15em] uppercase text-gray-500 dark:text-white/50 mb-3'>Based in</p>
                        <p className='inline-flex items-center gap-2 text-ink dark:text-white'><IconPin className='w-5 h-5' /> {profile.location}</p>
                    </div>
                    <div className={`${cardBase} p-6`}>
                        <p className='text-xs font-semibold tracking-[0.15em] uppercase text-gray-500 dark:text-white/50 mb-3'>Find me online</p>
                        <ul className='flex flex-col gap-2'>
                            {socials.map(({ label, href, Icon }) => (
                                <li key={label}>
                                    <a href={href} target='_blank' rel='noopener noreferrer' className='inline-flex items-center gap-3 text-gray-700 dark:text-white/80 hover:text-ink dark:hover:text-white hover:translate-x-1 duration-300'>
                                        <Icon className='w-4 h-4' /> {label}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>
                </Reveal>
                <Reveal delay={0.1}><ContactForm /></Reveal>
            </div>
        </Section>
    </>
)

export default Contact
