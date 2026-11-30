import { type LucideIcon, Cpu, Server, Layers, Orbit, Terminal } from 'lucide-react';

export interface BlogTheme {
    cardBorderHover: string;
    cardShadowHover: string;
    meshBg: string;
    cornerColor: string;
    barBg: string;
    ledGlow: string;
    categoryBadge: string;
    titleHover: string;
    tagHover: string;
    glowBlob: string;
}

export interface BlogPost {
    slug: string;
    postNumber: number;
    published: boolean;
    title: string;
    subtitle: string;
    date: string;
    readTime: string;
    category: string;
    tags: string[];
    accentColor: string;
    heroImage?: string;
    icon: LucideIcon;
    theme: BlogTheme;
    externalUrl?: string;
    claps?: number;
    source?: 'Medium' | 'Internal';
}

export const blogPosts: BlogPost[] = [
    {
        slug: 'listening-to-the-stars-kepler-python',
        postNumber: 1,
        published: true,
        source: 'Medium',
        title: 'Listening to the Stars: How Python Can Uncover Planets in Kepler’s Legacy',
        subtitle: 'Exploring astrophysics, exoplanet transit photometry, and how Python light-curve analysis uncovers hidden worlds in Kepler data.',
        date: 'Sep 12, 2025',
        readTime: '7 min read',
        category: 'Astrophysics & Python',
        tags: ['Python', 'Astrophysics', 'Kepler Mission', 'Light Curves'],
        accentColor: '#f59e0b', // Amber/Gold
        externalUrl: 'https://medium.com/@shindeshreeharsh157/listening-to-the-stars-how-python-can-uncover-planets-in-keplers-legacy-af1e2979ffbc',
        claps: 23,
        icon: Orbit,
        theme: {
            cardBorderHover: 'hover:border-amber-400/70',
            cardShadowHover: 'hover:shadow-[0_0_45px_rgba(245,158,11,0.25)]',
            meshBg: 'from-amber-950/35 via-zinc-950/90 to-black',
            cornerColor: 'group-hover:border-amber-400',
            barBg: 'bg-amber-400 shadow-[0_0_12px_rgba(245,158,11,0.9)]',
            ledGlow: 'bg-amber-400 shadow-[0_0_10px_rgba(245,158,11,1)]',
            categoryBadge: 'border-amber-400/50 text-amber-300 bg-amber-950/50 shadow-[0_0_15px_rgba(245,158,11,0.25)]',
            titleHover: 'group-hover:text-amber-200',
            tagHover: 'group-hover:border-amber-400/40 group-hover:text-amber-300 group-hover:bg-amber-950/30',
            glowBlob: 'bg-amber-500/20',
        },
    },
    {
        slug: 'the-renaissance-of-the-monolith',
        postNumber: 2,
        published: true,
        source: 'Medium',
        title: 'The Renaissance of the Monolith : Modular Monolith',
        subtitle: 'Exploring the modular monolith, domain-driven boundaries, and why modern software architecture is about tradeoffs, not industry trends.',
        date: 'Feb 7, 2026',
        readTime: '6 min read',
        category: 'Software Architecture',
        tags: ['Modular Monolith', 'Domain-Driven Design', 'System Architecture', 'Backend'],
        accentColor: '#10b981', // Emerald
        externalUrl: 'https://medium.com/@shindeshreeharsh157/the-renaissance-of-the-monolith-modular-monolith-ad9977d8a28d',
        claps: 55,
        icon: Layers,
        theme: {
            cardBorderHover: 'hover:border-emerald-400/70',
            cardShadowHover: 'hover:shadow-[0_0_45px_rgba(16,185,129,0.25)]',
            meshBg: 'from-emerald-950/35 via-zinc-950/90 to-black',
            cornerColor: 'group-hover:border-emerald-400',
            barBg: 'bg-emerald-400 shadow-[0_0_12px_rgba(16,185,129,0.9)]',
            ledGlow: 'bg-emerald-400 shadow-[0_0_10px_rgba(16,185,129,1)]',
            categoryBadge: 'border-emerald-400/50 text-emerald-300 bg-emerald-950/50 shadow-[0_0_15px_rgba(16,185,129,0.25)]',
            titleHover: 'group-hover:text-emerald-200',
            tagHover: 'group-hover:border-emerald-400/40 group-hover:text-emerald-300 group-hover:bg-emerald-950/30',
            glowBlob: 'bg-emerald-500/20',
        },
    },
    {
        slug: 'deconstructing-phonepe-transactions',
        postNumber: 3,
        published: true,
        source: 'Medium',
        title: 'Deconstructing PhonePe’s Journey to Billions of Transactions',
        subtitle: 'A technical deep dive into the resilient distributed engineering stack powering over 3.6 billion monthly financial transactions.',
        date: 'Nov 30, 2025',
        readTime: '8 min read',
        category: 'Distributed Systems',
        tags: ['Distributed Systems', 'HBase', 'FinTech', 'High Throughput'],
        accentColor: '#22d3ee', // Cyan
        externalUrl: 'https://medium.com/@shindeshreeharsh157/deconstructing-phonepes-journey-to-billions-of-transactions-8361e9f84e5f',
        claps: 1,
        icon: Server,
        theme: {
            cardBorderHover: 'hover:border-cyan-400/70',
            cardShadowHover: 'hover:shadow-[0_0_45px_rgba(34,211,238,0.25)]',
            meshBg: 'from-cyan-950/35 via-zinc-950/90 to-black',
            cornerColor: 'group-hover:border-cyan-400',
            barBg: 'bg-cyan-400 shadow-[0_0_12px_rgba(34,211,238,0.9)]',
            ledGlow: 'bg-cyan-400 shadow-[0_0_10px_rgba(34,211,238,1)]',
            categoryBadge: 'border-cyan-400/50 text-cyan-300 bg-cyan-950/50 shadow-[0_0_15px_rgba(34,211,238,0.25)]',
            titleHover: 'group-hover:text-cyan-200',
            tagHover: 'group-hover:border-cyan-400/40 group-hover:text-cyan-300 group-hover:bg-cyan-950/30',
            glowBlob: 'bg-cyan-500/20',
        },
    },
    {
        slug: 'my-midnight-battle-with-curl',
        postNumber: 4,
        published: true,
        source: 'Medium',
        title: 'My Midnight Battle with a curl Command',
        subtitle: 'A story of PowerShell character encoding quirks, an infuriating API bug, and what stood between me and a dream internship in Japan.',
        date: 'Aug 13, 2025',
        readTime: '5 min read',
        category: 'Engineering Stories',
        tags: ['PowerShell', 'curl', 'Debugging', 'Engineering Career'],
        accentColor: '#f43f5e', // Rose
        externalUrl: 'https://medium.com/@shindeshreeharsh157/my-midnight-battle-with-a-curl-command-ac6b22942f01',
        claps: 121,
        icon: Terminal,
        theme: {
            cardBorderHover: 'hover:border-rose-400/70',
            cardShadowHover: 'hover:shadow-[0_0_45px_rgba(244,63,94,0.25)]',
            meshBg: 'from-rose-950/35 via-zinc-950/90 to-black',
            cornerColor: 'group-hover:border-rose-400',
            barBg: 'bg-rose-400 shadow-[0_0_12px_rgba(244,63,94,0.9)]',
            ledGlow: 'bg-rose-400 shadow-[0_0_10px_rgba(244,63,94,1)]',
            categoryBadge: 'border-rose-400/50 text-rose-300 bg-rose-950/50 shadow-[0_0_15px_rgba(244,63,94,0.25)]',
            titleHover: 'group-hover:text-rose-200',
            tagHover: 'group-hover:border-rose-400/40 group-hover:text-rose-300 group-hover:bg-rose-950/30',
            glowBlob: 'bg-rose-500/20',
        },
    },
    {
        slug: 'endurance-loading-scene',
        postNumber: 5,
        published: true,
        source: 'Internal',
        title: 'Building the Endurance Loading Scene',
        subtitle: 'Deep dive into Three.js, React Three Fiber, and Draco compression to create an immersive cinematic gravity-assist sequence.',
        date: 'Oct 10, 2026',
        readTime: '4 min read',
        category: 'Graphics & WebGL',
        tags: ['Three.js', 'React Three Fiber', 'Draco GLTF', 'GLSL Shaders'],
        accentColor: '#f97316',
        heroImage: '/blogs/images/endurance_hero.png',
        icon: Cpu,
        theme: {
            cardBorderHover: 'hover:border-orange-500/70',
            cardShadowHover: 'hover:shadow-[0_0_50px_rgba(249,115,22,0.25)]',
            meshBg: 'from-orange-950/30 via-zinc-950/90 to-black',
            cornerColor: 'group-hover:border-orange-400',
            barBg: 'bg-orange-500 shadow-[0_0_12px_rgba(249,115,22,0.9)]',
            ledGlow: 'bg-orange-500 shadow-[0_0_10px_rgba(249,115,22,1)]',
            categoryBadge: 'border-orange-500/40 text-orange-300 bg-orange-950/40 shadow-[0_0_12px_rgba(249,115,22,0.2)]',
            titleHover: 'group-hover:text-orange-200',
            tagHover: 'group-hover:border-orange-500/30 group-hover:text-orange-200',
            glowBlob: 'bg-orange-500/15',
        },
    },
];

export const publishedPosts = blogPosts.filter((p) => p.published);
export const upcomingPosts = blogPosts.filter((p) => !p.published);
