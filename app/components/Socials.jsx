'use client'
import React, { useEffect, useRef, useState } from 'react'
import Script from 'next/script'
import Image from 'next/image'
import { assets } from '@/assets/assets'
import { socialLinks, tiktokVideos } from '@/assets/data'
import { Reveal, Section, SectionHeading } from './ui'

const getTikTokId = (url) => {
    const match = url.match(/\/(?:video|photo)\/(\d+)/)
    return match ? match[1] : ''
}

const EmbedCard = ({ url, widthClass, children }) => {
    const containerRef = useRef(null)
    const [loaded, setLoaded] = useState(false)
    const [timedOut, setTimedOut] = useState(false)

    useEffect(() => {
        const node = containerRef.current
        if (!node) return

        const MIN_HEIGHT = 40
        let resizeObserver

        const checkIframe = (iframe) => {
            if (iframe.offsetHeight > MIN_HEIGHT) {
                setLoaded(true)
                mutationObserver.disconnect()
                resizeObserver?.disconnect()
            }
        }

        const mutationObserver = new MutationObserver(() => {
            const iframe = node.querySelector('iframe')
            if (!iframe) return
            checkIframe(iframe)
            if (!resizeObserver) {
                resizeObserver = new ResizeObserver(() => checkIframe(iframe))
                resizeObserver.observe(iframe)
            }
        })
        mutationObserver.observe(node, { childList: true, subtree: true })

        const timer = setTimeout(() => {
            const iframe = node.querySelector('iframe')
            if (!iframe || iframe.offsetHeight <= MIN_HEIGHT) setTimedOut(true)
        }, 15000)

        return () => {
            mutationObserver.disconnect()
            resizeObserver?.disconnect()
            clearTimeout(timer)
        }
    }, [])

    const showFallback = timedOut && !loaded

    return (
        <div
            className={`shrink-0 snap-center leading-none ${widthClass} rounded-2xl overflow-hidden border border-gray-200 dark:border-ink-line`}
        >
            {showFallback ? (
                <a
                    href={url}
                    target='_blank'
                    rel='noopener noreferrer'
                    className='flex aspect-[9/16] flex-col items-center justify-center gap-2 bg-light-hover text-center text-sm text-gray-600 duration-500 hover:bg-light-hover dark:bg-dark-hover dark:text-white/70 p-6'
                >
                    <span>Preview blocked by your browser</span>
                    <span className='underline'>Open the original post</span>
                </a>
            ) : (
                <div ref={containerRef} className='block leading-none'>{children}</div>
            )}
        </div>
    )
}

const Socials = () => {
    return (
        <Section id='socials' muted>
            <SectionHeading eyebrow='Follow along' title='Build logs & dev life'>
                I share what I&apos;m building, behind-the-scenes content and lessons from shipping apps on TikTok.
            </SectionHeading>

            <Reveal>
                <div className='flex items-center justify-between mb-6'>
                    <div className='flex items-center gap-3'>
                        <Image src={assets.tiktok} alt='' className='w-10 h-10 rounded-lg' />
                        <div>
                            <h3 className='font-semibold text-ink dark:text-white leading-tight'>TikTok</h3>
                            <p className='text-sm text-gray-600 dark:text-white/70'>{socialLinks.tiktok.handle}</p>
                        </div>
                    </div>
                    <a
                        href={socialLinks.tiktok.url}
                        target='_blank'
                        rel='noopener noreferrer'
                        className='text-sm font-medium border border-gray-300 dark:border-white/30 rounded-full py-2 px-5 text-ink dark:text-white hover:bg-accent hover:border-accent hover:text-ink duration-300'
                    >
                        Follow
                    </a>
                </div>

                <div className='flex gap-5 overflow-x-auto pb-4 snap-x snap-mandatory'>
                    {tiktokVideos.map((url) => (
                        <EmbedCard key={url} url={url} widthClass='w-[260px] sm:w-[325px]'>
                            <blockquote
                                className='tiktok-embed'
                                cite={url}
                                data-video-id={getTikTokId(url)}
                                style={{ maxWidth: '325px', minWidth: '260px', margin: 0 }}
                            >
                                <section></section>
                            </blockquote>
                        </EmbedCard>
                    ))}
                </div>
            </Reveal>

            <Script
                src='https://www.tiktok.com/embed.js'
                strategy='afterInteractive'
            />
        </Section>
    )
}

export default Socials
