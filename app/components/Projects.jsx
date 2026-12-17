'use client'
import React from 'react'
import Image from 'next/image'
import { projects } from '@/assets/data'
import { IconArrowUpRight, IconCheck, IconGitHub } from '@/assets/icons'
import { ButtonLink, PageHero, Reveal, Section, SectionHeading, Tag, cardBase, cardHover } from './ui'

const ProjectImage = ({ project, sizes, className = '' }) =>
    project.image ? (
        project.imageBg ? (
            <div className='w-full h-full flex items-center justify-center' style={{ backgroundColor: project.imageBg }}>
                <Image src={project.image} alt={`${project.title} cover`} width={1024} height={500} sizes={sizes} className={`w-full h-auto ${className}`} />
            </div>
        ) : (
            <Image src={project.image} alt={`${project.title} screenshots`} width={670} height={670} sizes={sizes} className={`w-full h-full object-cover ${className}`} />
        )
    ) : (
        <div className={`w-full h-full flex items-center justify-center bg-ink text-accent font-ovo text-6xl ${className}`} aria-hidden='true'>
            {project.title.slice(0, 2)}
        </div>
    )

const ProjectLinks = ({ links }) => (
    <div className='flex flex-wrap gap-3'>
        {links.live && (
            <a href={links.live} target='_blank' rel='noopener noreferrer' className='inline-flex items-center gap-1.5 text-sm font-medium text-ink dark:text-white underline underline-offset-4 decoration-accent-dark decoration-2 hover:decoration-ink dark:hover:decoration-white'>
                {links.live.includes('play.google.com') ? 'Get it on Google Play' : 'Live demo'} <IconArrowUpRight className='w-4 h-4' />
            </a>
        )}
        {links.code && (
            <a href={links.code} target='_blank' rel='noopener noreferrer' className='inline-flex items-center gap-1.5 text-sm font-medium text-ink dark:text-white underline underline-offset-4 decoration-accent-dark decoration-2 hover:decoration-ink dark:hover:decoration-white'>
                <IconGitHub className='w-4 h-4' /> Source code
            </a>
        )}
    </div>
)

const LiveBadge = ({ children }) => (
    <span className='absolute top-4 left-4 z-10 inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1 rounded-full bg-white text-ink shadow'>
        <span className='w-1.5 h-1.5 rounded-full bg-green-500' aria-hidden='true' /> {children}
    </span>
)

// Compact card for the home page
export const ProjectCard = ({ project, index }) => (
    <Reveal as='article' delay={0.1 * index} className={`group ${cardBase} overflow-hidden flex flex-col ${cardHover}`}>
        <div className='relative aspect-[4/3] overflow-hidden bg-light-hover dark:bg-dark-hover'>
            {project.badge && <LiveBadge>{project.badge}</LiveBadge>}
            <ProjectImage project={project} sizes='(min-width: 1024px) 360px, (min-width: 640px) 50vw, 90vw' className='group-hover:scale-105 duration-700' />
        </div>
        <div className='p-6 flex flex-col flex-1'>
            <p className='text-xs font-semibold tracking-[0.15em] uppercase text-gray-500 dark:text-white/50'>{project.type}</p>
            <h3 className='mt-2 text-xl font-semibold text-ink dark:text-white'>{project.title}</h3>
            <p className='mt-2 text-sm text-gray-600 dark:text-white/70 leading-relaxed'>{project.summary}</p>
            <div className='mt-4 flex flex-wrap gap-2'>
                {project.stack.map((s) => <Tag key={s}>{s}</Tag>)}
            </div>
            <div className='mt-auto pt-5'><ProjectLinks links={project.links} /></div>
        </div>
    </Reveal>
)

export const FeaturedProjects = () => (
    <Section id='work'>
        <div className='flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12'>
            <SectionHeading eyebrow='Selected work' title='Things I’ve built' className='!mb-0'>
                Mobile apps and APIs covering payments, real-time chat, authentication and offline storage.
            </SectionHeading>
            <ButtonLink href='/projects' variant='outline' className='self-start sm:self-auto shrink-0'>All projects</ButtonLink>
        </div>
        <div className='grid sm:grid-cols-2 lg:grid-cols-3 gap-6'>
            {projects.filter((p) => p.featured).map((project, i) => (
                <ProjectCard key={project.slug} project={project} index={i} />
            ))}
        </div>
    </Section>
)

// Full projects page: alternating detailed rows
const ProjectsPage = () => (
    <>
        <PageHero eyebrow='Projects' title='Apps and services I’ve designed, built and shipped'>
            <p>From Abo, a family-safety app live on Google Play, to Flutter clients and Node.js backends. Each project lists what it does and what I built.</p>
        </PageHero>

        <Section>
            <div className='flex flex-col gap-10'>
                {projects.map((project, index) => (
                    <Reveal
                        as='article'
                        key={project.slug}
                        id={project.slug}
                        className={`scroll-mt-28 ${cardBase} overflow-hidden grid md:grid-cols-2 ${cardHover}`}
                    >
                        <div className={`relative aspect-square md:aspect-auto md:min-h-[22rem] overflow-hidden bg-light-hover dark:bg-dark-hover ${index % 2 ? 'md:order-2' : ''}`}>
                            {project.badge && <LiveBadge>{project.badge}</LiveBadge>}
                            <ProjectImage project={project} sizes='(min-width: 768px) 50vw, 100vw' />
                        </div>
                        <div className='p-6 sm:p-10 flex flex-col'>
                            <div className='flex items-center gap-3'>
                                <span className='font-ovo text-3xl text-gray-300 dark:text-white/20'>{String(index + 1).padStart(2, '0')}</span>
                                <span className='text-xs font-semibold tracking-[0.15em] uppercase text-gray-500 dark:text-white/50'>{project.type}</span>
                            </div>
                            <h2 className='mt-3 font-ovo text-3xl text-ink dark:text-white'>{project.title}</h2>
                            <p className='mt-3 text-gray-600 dark:text-white/70'>{project.summary}</p>

                            <p className='mt-6 text-xs font-semibold tracking-[0.15em] uppercase text-gray-500 dark:text-white/50'>What I built</p>
                            <ul className='mt-3 flex flex-col gap-2 text-sm text-gray-700 dark:text-white/80'>
                                {project.features.map((f) => (
                                    <li key={f} className='flex gap-2.5'>
                                        <IconCheck className='w-4 h-4 mt-1.5 shrink-0 text-accent-ink dark:text-accent' />
                                        <span className='leading-relaxed'>{f}</span>
                                    </li>
                                ))}
                            </ul>

                            <div className='mt-6 flex flex-wrap gap-2'>
                                {project.stack.map((s) => <Tag key={s}>{s}</Tag>)}
                            </div>
                            <div className='mt-auto pt-6'><ProjectLinks links={project.links} /></div>
                        </div>
                    </Reveal>
                ))}
            </div>
        </Section>
    </>
)

export default ProjectsPage
