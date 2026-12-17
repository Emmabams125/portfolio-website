import { assets } from './assets'

/*
 * All site copy and links live here, so the pages never need editing for content changes.
 * Content is taken from Emmanuel's CV (public/Emmanuel_Bamiduro_CV.pdf).
 */

export const profile = {
    name: 'Emmanuel Bamiduro',
    fullName: 'Emmanuel Oluwafemi Bamiduro',
    role: 'Software Engineer',
    specialties: ['Flutter & Mobile', 'Node.js', 'React & Next.js'],
    location: 'Abuja, Nigeria. Open to remote work',
    tagline: 'I build cross-platform mobile apps, web interfaces and the backend services behind them.',
    resumeUrl: '/Emmanuel_Bamiduro_CV.pdf',
    resumeFileName: 'Emmanuel_Bamiduro_CV.pdf',
}

export const navLinks = [
    { label: 'Home', href: '/' },
    { label: 'Projects', href: '/projects' },
    { label: 'About', href: '/about' },
    { label: 'Contact', href: '/contact' },
]

export const contactInfo = {
    email: 'emmabamiduro@gmail.com',
    github: 'https://github.com/Emmabams125',
    linkedin: 'https://www.linkedin.com/in/emmanuel-bamiduro-1575a6232/',
    x: 'https://x.com/EmmaBamz',
    // Web3Forms access keys are designed to be public (they only allow sending to your inbox)
    web3formsKey: '3a3df39a-d6a8-4837-abf1-a7208b6f5f46',
}

export const highlights = [
    { value: 'Live', label: 'Abo, my app on Google Play' },
    { value: 'Production', label: 'Flutter apps at Middleman' },
    { value: 'Mobile, Web, API', label: 'Flutter, Next.js, Node.js' },
]

export const services = [
    {
        icon: 'mobile',
        title: 'Mobile apps',
        tags: ['Flutter', 'Dart', 'GetX'],
        description: 'Cross-platform iOS and Android apps: onboarding, payments, real-time chat and media, biometric auth and offline storage.',
    },
    {
        icon: 'server',
        title: 'Backend & APIs',
        tags: ['Node.js', 'Express', 'MongoDB'],
        description: 'RESTful APIs with token-based auth, ordering, payment and transaction logic, structured with controllers, repositories and modules.',
    },
    {
        icon: 'web',
        title: 'Web frontends',
        tags: ['React', 'Next.js', 'TypeScript'],
        description: 'Fast, responsive and accessible web interfaces built with React and Next.js, wired to real backend data.',
    },
    {
        icon: 'design',
        title: 'UI/UX design',
        tags: ['Figma', 'Prototyping', 'User research'],
        description: 'Interfaces designed for accessibility and usability, validated with user testing and handed over cleanly to developers.',
    },
]

/*
 * Projects. To strengthen these further, add a live link, a code link, and a measurable result where you have one.
 * Leave a link empty ('') to hide its button. Leave `image` empty to show a styled placeholder.
 */
export const projects = [
    {
        slug: 'abo',
        title: 'Abo: Family Safety',
        type: 'Mobile app, live on Google Play',
        badge: 'Live',
        image: '/projects/abo.png',
        imageBg: '#1f9a50', // wide store graphic: shown whole on its brand colour instead of cropped
        stack: ['Flutter', 'MVVM (Stacked)', 'Socket.IO', 'Firebase Messaging', 'Maps'],
        summary: 'A family-safety app: a private Circle on a live map, one-tap check-ins and an SOS that records and shares video. I’m the engineer behind the app and built it end to end for Letscync Ltd.',
        features: [
            'Private Circles with invite codes and admin approval',
            'Live location map with battery level, call and directions for each member',
            'Hold-to-trigger SOS that sends location, battery and medical notes, and records a short video automatically',
            'Real-time updates over Socket.IO and push notifications with Firebase Cloud Messaging',
            'Community alerts with photo/video posts, reporting and blocking',
            'Phone OTP sign-in, secure session storage and per-flavour environment config',
        ],
        links: { live: 'https://play.google.com/store/apps/details?id=com.abo.app&hl=en_US', code: '' },
        featured: true,
    },
    {
        slug: 'qr-attendance',
        title: 'QR Code Attendance System',
        type: 'Mobile app + API',
        image: '/work-4.png',
        stack: ['Flutter', 'Node.js', 'REST API'],
        summary: 'Attendance taken by scanning a session QR code, with logs and reports for admins.',
        features: [
            'Session QR code generation and real-time scanning',
            'Authentication with token-based authorization',
            'Attendance logging and admin reporting',
            'Node.js REST API integrated with the Flutter client',
        ],
        links: { live: '', code: '' },
        featured: true,
    },
    {
        slug: 'crypto-finance-app',
        title: 'Crypto / Finance App',
        type: 'Mobile app',
        image: '/work-3.png',
        stack: ['Flutter', 'Dart', 'REST API'],
        summary: 'Community savings pools and crypto trading in one app.',
        features: [
            'Community-pool subscriptions with give/receive cycles',
            'Crypto buy/sell with market-depth previews',
            'Dashboard and in-app chat workflows',
        ],
        links: { live: '', code: '' },
        featured: true,
    },
    {
        slug: 'dating-app',
        title: 'Dating App',
        type: 'Mobile app',
        image: '/work-2.png',
        stack: ['Flutter', 'Dart', 'REST API'],
        summary: 'Swipe-based matching with profiles and messaging.',
        features: [
            'Onboarding and profile setup',
            'Swipe-based matching',
            'Authentication and real-time messaging via backend APIs',
        ],
        links: { live: '', code: '' },
        featured: false,
    },
    {
        slug: 'restaurant-app',
        title: 'Restaurant App',
        type: 'Mobile app',
        image: '/work-1.png',
        stack: ['Flutter', 'Dart'],
        summary: 'Browse a menu, build a cart and check out.',
        features: [
            'Menu browsing and item details',
            'Cart management',
            'Ordering and checkout flow',
        ],
        links: { live: '', code: '' },
        featured: false,
    },
    {
        slug: 'uptodo',
        title: 'UpTodo: Task Manager',
        type: 'Mobile app',
        image: '',
        stack: ['Flutter', 'GetX', 'Hive'],
        summary: 'A task manager with multi-step task creation and offline storage.',
        features: [
            'Onboarding and multi-step task creation',
            'GetX state management',
            'Local persistence with Hive',
            'Custom dark and light themes',
        ],
        links: { live: '', code: '' },
        featured: false,
    },
]

export const aboutText = [
    'I’m a software engineer with 1 to 3 years of professional and project experience building cross-platform mobile apps, web interfaces and backend services. I’m strongest in Flutter and Dart, with working experience across Node.js, Express, React and Next.js.',
    'Day to day I work on production apps: integrating REST APIs, authentication, payments, procurement and transaction workflows, real-time chat, and tracking down performance and reliability issues. I work closely with product, design, backend and QA teams to ship and maintain software people rely on.',
]

export const infoList = [
    { icon: 'code', title: 'Core stack', description: 'Flutter, Dart, Node.js, React, Next.js' },
    { icon: 'cap', title: 'Education', description: 'B.Sc. Computer Science, University of Nigeria, Nsukka (2021 to 2025)' },
    { icon: 'folder', title: 'Experience', description: 'Production mobile apps, APIs, UI/UX and IT operations' },
]

export const skillGroups = [
    { title: 'Mobile', items: ['Flutter', 'Dart', 'GetX'] },
    { title: 'Frontend', items: ['React', 'Next.js', 'JavaScript', 'TypeScript'] },
    { title: 'Backend', items: ['Node.js', 'Express.js', 'REST APIs'] },
    { title: 'Data & storage', items: ['MongoDB', 'PostgreSQL', 'Firebase', 'Hive'] },
    { title: 'Engineering', items: ['API integration', 'Authentication', 'Payments', 'State management', 'Testing', 'Debugging'] },
    { title: 'Tools & practices', items: ['Git', 'GitHub', 'Code reviews', 'Performance profiling', 'Figma'] },
]

export const tools = [
    { name: 'Flutter', icon: assets.flutter },
    { name: 'Node.js', icon: assets.nodejs },
    { name: 'Next.js', icon: assets.nextjs },
    { name: 'Firebase', icon: assets.firebase },
    { name: 'MongoDB', icon: assets.mongodb },
    { name: 'Hive', icon: assets.hive },
    { name: 'Figma', icon: assets.figma },
    { name: 'Git', icon: assets.git },
    { name: 'VS Code', icon: assets.vscode },
]

// Newest first. Optional `link: { label: 'View on Google Play', url: 'https://play.google.com/store/apps/details?id=...' }`
export const experience = [
    {
        role: 'Junior Flutter Developer',
        company: 'Middleman',
        period: 'Nov 2025 to Present',
        location: 'Abuja / Remote',
        bullets: [
            'Contribute to the production Agent and Customer mobile apps: implementing features, fixing defects and supporting release readiness.',
            'Integrated Equip procurement at cart-item level, supporting mixed Marketplace and Equip orders across quoting, payment request, sourcing, tracking and delivery.',
            'Improved in-app chat and media: video playback, multi-image uploads, document attachments, reconnection handling and chat state.',
            'Worked on biometric authentication, payment and transaction flows, order handling and customer-facing reliability fixes.',
            'Investigated startup and render performance, asset sizes, caching, refresh behaviour and network/session handling.',
        ],
    },
    {
        role: 'Frontend Software Engineering Intern',
        company: 'Obiveri',
        period: 'Oct 2026 to Present',
        location: 'Startup, part time',
        bullets: [
            'Contribute to frontend development across web and mobile applications using Flutter and modern web technologies.',
            'Collaborate on product implementation in a fast-moving startup team.',
        ],
    },
    {
        role: 'Software Developer',
        company: 'Rick Development Ltd.',
        period: 'Mar 2025 to Aug 2025',
        bullets: ['Delivered software solutions and contributed features to mobile applications.'],
    },
    {
        role: 'UI/UX Designer',
        company: 'Comnavig ICT Advisers',
        period: '2024 to 2025',
        location: 'Abuja',
        bullets: [
            'Designed web and mobile interfaces with a focus on accessibility, responsiveness and usability.',
            'Ran user research and testing, built interactive prototypes and worked with developers to turn designs into working interfaces.',
        ],
    },
    {
        role: 'IT Personnel',
        company: 'Federal Competition and Consumer Protection Commission (FCCPC)',
        period: '2024 to 2025',
        location: 'Abuja',
        bullets: [
            'Installed and managed a visitor management system and provided technical support to staff.',
            'Contributed to a centralised complaint-tracking system.',
        ],
    },
]

export const education = {
    degree: 'B.Sc. Computer Science',
    school: 'University of Nigeria, Nsukka (UNN)',
    period: '2021 to 2025',
}

export const socialLinks = {
    tiktok: { handle: '@emmabams125', url: 'https://www.tiktok.com/@emmabams125' },
    instagram: { handle: '@emmabams125', url: 'https://www.instagram.com/emmabams125/' },
}

export const tiktokVideos = [
    'https://www.tiktok.com/@emmabams125/video/7677721302374927637',
    'https://www.tiktok.com/@emmabams125/video/7656494936400956692',
    'https://www.tiktok.com/@emmabams125/video/7670285863926205716',
    'https://www.tiktok.com/@emmabams125/photo/7675841749692026119',
]
