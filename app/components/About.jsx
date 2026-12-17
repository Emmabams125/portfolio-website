'use client'
import React from 'react'
import Image from 'next/image'
import { assets } from '@/assets/assets'
import { aboutText, education, experience, infoList, profile, skillGroups, tools } from '@/assets/data'
import { IconArrowUpRight, IconDownload, TopicIcon } from '@/assets/icons'
import { Bullet, ButtonLink, PageHero, Reveal, Section, SectionHeading, Tag, cardBase, cardHover } from './ui'

const About = () => (
    <>
        <PageHero eyebrow='About' title='Software engineer focused on mobile, with the full stack behind it'>
            <p>{profile.tagline}</p>
        </PageHero>

        {/* Bio */}
        <Section>
            <div className='grid lg:grid-cols-[1fr_1.4fr] gap-14 items-start'>
                <Reveal className='relative max-w-sm mx-auto lg:mx-0 w-full'>
                    <div className='absolute inset-0 -translate-x-4 translate-y-4 rounded-[2rem] bg-accent' aria-hidden='true' />
                    <Image src={assets.profile_img} alt={`Portrait of ${profile.name}`} sizes='(min-width: 1024px) 384px, 90vw' className='relative w-full h-auto rounded-[2rem] border border-ink dark:border-white/20' />
                </Reveal>
                <div>
                    {aboutText.map((p, i) => (
                        <Reveal as='p' key={i} delay={0.1 * i} className='mb-5 text-lg text-gray-700 dark:text-white/80 leading-relaxed'>{p}</Reveal>
                    ))}
                    <ul className='mt-8 grid sm:grid-cols-3 gap-4'>
                        {infoList.map(({ icon, title, description }, i) => (
                            <Reveal as='li' key={title} delay={0.1 * i} className={`${cardBase} p-5 ${cardHover}`}>
                                <TopicIcon name={icon} className='w-6 h-6 text-ink dark:text-white' />
                                <h3 className='mt-3 font-semibold text-ink dark:text-white'>{title}</h3>
                                <p className='mt-1 text-sm text-gray-600 dark:text-white/70 leading-snug'>{description}</p>
                            </Reveal>
                        ))}
                    </ul>
                    <Reveal delay={0.3} className='mt-8'>
                        <ButtonLink href={profile.resumeUrl} download={profile.resumeFileName} icon={<IconDownload className='w-4 h-4' />}>Download full CV</ButtonLink>
                    </Reveal>
                </div>
            </div>
        </Section>

        {/* Experience timeline */}
        <Section muted>
            <SectionHeading eyebrow='Experience' title='Where I’ve worked' />
            <ol className='relative border-l border-gray-300 dark:border-ink-line ml-2 flex flex-col gap-8'>
                {experience.map(({ role, company, period, location, bullets, link }, index) => (
                    <Reveal as='li' key={`${company}-${role}`} delay={0.05 * index} className='relative pl-8 sm:pl-10'>
                        <span className={`absolute -left-[7px] top-8 w-3.5 h-3.5 rounded-full border-2 border-ink dark:border-white ${index === 0 ? 'bg-accent' : 'bg-white dark:bg-ink'}`} aria-hidden='true' />
                        <div className={`${cardBase} p-6 sm:p-8 ${cardHover}`}>
                            <div className='flex flex-wrap items-start justify-between gap-3 mb-4'>
                                <div>
                                    <h3 className='text-lg font-semibold text-ink dark:text-white'>{role}</h3>
                                    <p className='text-gray-600 dark:text-white/70'>{company}{location ? `, ${location}` : ''}</p>
                                </div>
                                <span className='text-sm text-ink bg-accent/70 rounded-full px-3 py-0.5 whitespace-nowrap'>{period}</span>
                            </div>
                            <ul className='flex flex-col gap-1.5 text-sm text-gray-700 dark:text-white/80 leading-relaxed'>
                                {bullets.map((b) => <Bullet key={b}>{b}</Bullet>)}
                            </ul>
                            {link && (
                                <a href={link.url} target='_blank' rel='noopener noreferrer' className='mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-ink dark:text-white underline underline-offset-4 decoration-accent-dark decoration-2 hover:decoration-ink dark:hover:decoration-white'>
                                    {link.label} <IconArrowUpRight className='w-4 h-4' />
                                </a>
                            )}
                        </div>
                    </Reveal>
                ))}
            </ol>
        </Section>

        {/* Skills */}
        <Section>
            <SectionHeading eyebrow='Skills' title='Tools of the trade' />
            <div className='grid sm:grid-cols-2 lg:grid-cols-3 gap-5'>
                {skillGroups.map(({ title, items }, i) => (
                    <Reveal key={title} delay={0.05 * i} className={`${cardBase} p-6`}>
                        <h3 className='text-sm font-semibold tracking-[0.15em] uppercase text-gray-500 dark:text-white/50 mb-4'>{title}</h3>
                        <div className='flex flex-wrap gap-2'>{items.map((s) => <Tag key={s}>{s}</Tag>)}</div>
                    </Reveal>
                ))}
            </div>
            <ul className='mt-10 flex flex-wrap gap-3'>
                {tools.map(({ name, icon }) => (
                    <li key={name} title={name} className='w-14 h-14 flex items-center justify-center rounded-xl border border-gray-200 dark:border-ink-line bg-white dark:bg-white/90 hover:-translate-y-1 duration-300'>
                        <Image src={icon} alt={name} className='w-7 h-7 object-contain' />
                    </li>
                ))}
            </ul>
        </Section>

        {/* Education */}
        <Section muted>
            <SectionHeading eyebrow='Education' title='Academic background' />
            <Reveal className={`${cardBase} p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center gap-6 max-w-3xl ${cardHover}`}>
                <span className='w-14 h-14 rounded-2xl bg-accent text-ink flex items-center justify-center shrink-0'>
                    <TopicIcon name='cap' className='w-7 h-7' />
                </span>
                <div className='flex-1'>
                    <h3 className='text-lg font-semibold text-ink dark:text-white'>{education.degree}</h3>
                    <p className='text-gray-600 dark:text-white/70'>{education.school}</p>
                </div>
                <span className='self-start sm:self-center text-sm text-gray-600 dark:text-white/70 border border-gray-200 dark:border-ink-line rounded-full px-3 py-0.5'>{education.period}</span>
            </Reveal>
        </Section>
    </>
)

export default About
