import { type LucideIcon, Cpu, Server, Shield } from 'lucide-react';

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
}

export const blogPosts: BlogPost[] = [
    {
        slug: 'endurance-loading-scene',
        postNumber: 1,
        published: true,
        title: 'Building the Endurance Loading Scene',
        subtitle: 'Deep dive into Three.js, React Three Fiber, and Draco compression to create an immersive cinematic gravity-assist sequence.',
        date: 'Oct 10, 2026',
        readTime: '4 min read',
        category: 'Graphics & WebGL',
        tags: ['Three.js', 'React Three Fiber', 'Draco GLTF', 'Shaders'],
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
    {
        slug: 'building-orion-orchestrator',
        postNumber: 2,
        published: false,
        title: 'Orion: Distributed ML Job Orchestrator',
        subtitle: 'Designing a durable Kubernetes-native job execution engine with Redis Streams priority queues, gRPC, and DAG pipelines.',
        date: 'Coming Soon',
        readTime: '8 min read',
        category: 'Distributed Systems',
        tags: ['Go', 'Kubernetes', 'Redis Streams', 'gRPC'],
        accentColor: '#22d3ee',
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
        slug: 'tileguard-geospatial-devtools',
        postNumber: 3,
        published: false,
        title: 'TileGuard: ESLint for Vector Tile Architecture',
        subtitle: 'Rule-based validation engine and automated schema enforcement for MapLibre styles and Mapbox vector tile specifications.',
        date: 'Coming Soon',
        readTime: '6 min read',
        category: 'DevTools & Geospatial',
        tags: ['TypeScript', 'MapLibre', 'Node.js', 'Vector Tiles'],
        accentColor: '#a3e635',
        icon: Shield,
        theme: {
            cardBorderHover: 'hover:border-lime-400/70',
            cardShadowHover: 'hover:shadow-[0_0_45px_rgba(163,230,53,0.25)]',
            meshBg: 'from-lime-950/35 via-zinc-950/90 to-black',
            cornerColor: 'group-hover:border-lime-400',
            barBg: 'bg-lime-400 shadow-[0_0_12px_rgba(163,230,53,0.9)]',
            ledGlow: 'bg-lime-400 shadow-[0_0_10px_rgba(163,230,53,1)]',
            categoryBadge: 'border-lime-400/50 text-lime-300 bg-lime-950/50 shadow-[0_0_15px_rgba(163,230,53,0.25)]',
            titleHover: 'group-hover:text-lime-200',
            tagHover: 'group-hover:border-lime-400/40 group-hover:text-lime-300 group-hover:bg-lime-950/30',
            glowBlob: 'bg-lime-500/20',
        },
    },
];

export const publishedPosts = blogPosts.filter((p) => p.published);
export const upcomingPosts = blogPosts.filter((p) => !p.published);
