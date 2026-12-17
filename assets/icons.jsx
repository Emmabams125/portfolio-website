import React from 'react'

// Inline SVG icons: they inherit `currentColor`, so they work in light and dark mode without separate image files.
const Stroke = ({ children, ...props }) => (
    <svg viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth='1.8' strokeLinecap='round' strokeLinejoin='round' aria-hidden='true' {...props}>
        {children}
    </svg>
)

export const IconArrowRight = (p) => <Stroke {...p}><path d='M5 12h14m0 0-6-6m6 6-6 6' /></Stroke>
export const IconArrowUpRight = (p) => <Stroke {...p}><path d='M7 17 17 7M8 7h9v9' /></Stroke>
export const IconDownload = (p) => <Stroke {...p}><path d='M12 3v12m0 0-4-4m4 4 4-4' /><path d='M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2' /></Stroke>
export const IconMail = (p) => <Stroke {...p}><rect x='3' y='5' width='18' height='14' rx='2' /><path d='m4 7 8 6 8-6' /></Stroke>
export const IconMenu = (p) => <Stroke {...p}><path d='M4 7h16M4 12h16M4 17h16' /></Stroke>
export const IconClose = (p) => <Stroke {...p}><path d='M6 6l12 12M18 6 6 18' /></Stroke>
export const IconSun = (p) => <Stroke {...p}><circle cx='12' cy='12' r='4' /><path d='M12 2v2m0 16v2M4.9 4.9l1.4 1.4m11.4 11.4 1.4 1.4M2 12h2m16 0h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4' /></Stroke>
export const IconMoon = (p) => <Stroke {...p}><path d='M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z' /></Stroke>
export const IconPin = (p) => <Stroke {...p}><path d='M12 21s-7-6.1-7-11a7 7 0 0 1 14 0c0 4.9-7 11-7 11Z' /><circle cx='12' cy='10' r='2.5' /></Stroke>
export const IconCopy = (p) => <Stroke {...p}><rect x='9' y='9' width='12' height='12' rx='2' /><path d='M5 15H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v1' /></Stroke>
export const IconCheck = (p) => <Stroke {...p}><path d='m5 12 5 5 9-10' /></Stroke>

export const IconGitHub = (p) => (
    <svg viewBox='0 0 24 24' fill='currentColor' aria-hidden='true' {...p}>
        <path d='M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.7c-2.78.6-3.37-1.34-3.37-1.34-.45-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.9 1.52 2.34 1.08 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.94 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.65 0 0 .84-.27 2.75 1.02a9.5 9.5 0 0 1 5 0c1.91-1.29 2.75-1.02 2.75-1.02.55 1.38.2 2.4.1 2.65.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.68-4.57 4.93.36.31.68.92.68 1.85v2.74c0 .27.18.58.69.48A10 10 0 0 0 12 2Z' />
    </svg>
)

export const IconLinkedIn = (p) => (
    <svg viewBox='0 0 24 24' fill='currentColor' aria-hidden='true' {...p}>
        <path d='M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9h4v12H3V9Zm7 0h3.8v1.7h.05c.53-.95 1.83-1.95 3.77-1.95C21.9 8.75 23 11 23 14.3V21h-4v-5.9c0-1.4-.03-3.2-1.95-3.2-1.96 0-2.26 1.53-2.26 3.1V21h-4V9Z' />
    </svg>
)

export const IconX = (p) => (
    <svg viewBox='0 0 24 24' fill='currentColor' aria-hidden='true' {...p}>
        <path d='M17.75 3h3.07l-6.7 7.66L22 21h-6.17l-4.83-6.32L5.47 21H2.4l7.17-8.2L2 3h6.33l4.37 5.77L17.75 3Zm-1.08 16.2h1.7L7.4 4.73H5.58L16.67 19.2Z' />
    </svg>
)

// Topic icons referenced by name from assets/data.js
const topicIcons = {
    mobile: (p) => <Stroke {...p}><rect x='6' y='2' width='12' height='20' rx='2.5' /><path d='M11 18h2' /></Stroke>,
    server: (p) => <Stroke {...p}><rect x='3' y='4' width='18' height='7' rx='1.5' /><rect x='3' y='13' width='18' height='7' rx='1.5' /><path d='M7 7.5h.01M7 16.5h.01' /></Stroke>,
    web: (p) => <Stroke {...p}><rect x='2' y='4' width='20' height='16' rx='2' /><path d='M2 9h20M6 6.5h.01M9 6.5h.01' /></Stroke>,
    design: (p) => <Stroke {...p}><path d='m12 19 7-7 3 3-7 7-3-3Z' /><path d='m18 13-1.5-7.5L2 2l3.5 14.5L13 18l5-5Z' /><path d='m2 2 7.6 7.6' /><circle cx='11' cy='11' r='2' /></Stroke>,
    code: (p) => <Stroke {...p}><path d='m8 6-6 6 6 6M16 6l6 6-6 6' /></Stroke>,
    cap: (p) => <Stroke {...p}><path d='m2 9 10-5 10 5-10 5-10-5Z' /><path d='M6 11v5c0 1.1 2.69 2 6 2s6-.9 6-2v-5' /></Stroke>,
    folder: (p) => <Stroke {...p}><path d='M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7Z' /></Stroke>,
}

export const TopicIcon = ({ name, ...props }) => {
    const Icon = topicIcons[name] ?? topicIcons.code
    return <Icon {...props} />
}
