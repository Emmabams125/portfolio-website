'use client'
import React from 'react'
import { services } from '@/assets/data'
import { TopicIcon } from '@/assets/icons'
import { Reveal, Section, SectionHeading, cardBase, cardHover } from './ui'

const Services = () => (
    <Section id='services' muted>
        <SectionHeading eyebrow='What I do' title='From interface to API'>
            I work across the whole product: the mobile or web client, the backend it talks to, and the design that ties them together.
        </SectionHeading>

        <div className='grid sm:grid-cols-2 lg:grid-cols-4 gap-6'>
            {services.map(({ icon, title, tags, description }, index) => (
                <Reveal key={title} delay={0.1 * index} className={`${cardBase} p-7 flex flex-col ${cardHover}`}>
                    <span className='w-12 h-12 rounded-xl bg-accent text-ink flex items-center justify-center'>
                        <TopicIcon name={icon} className='w-6 h-6' />
                    </span>
                    <h3 className='mt-5 text-lg font-semibold text-ink dark:text-white'>{title}</h3>
                    <p className='mt-1 text-xs font-medium text-gray-500 dark:text-white/50'>{tags.join(', ')}</p>
                    <p className='mt-3 text-sm text-gray-600 dark:text-white/70 leading-relaxed'>{description}</p>
                </Reveal>
            ))}
        </div>
    </Section>
)

export default Services
