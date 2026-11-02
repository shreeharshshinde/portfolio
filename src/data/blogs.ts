export interface BlogPost {
    slug: string;
    title: string;
    subtitle: string;
    date: string;
    readTime: string;
    category: string;
    tags: string[];
    accentColor: string; // Hex color for glow and borders
    tagColor: string;
    heroImage?: string;
}

export const blogPosts: BlogPost[] = [
    {
        slug: 'endurance-loading-scene',
        title: 'Building the Endurance Loading Scene',
        subtitle: 'Deep dive into Three.js, React Three Fiber, and Draco compression to create an immersive cinematic gravity-assist sequence.',
        date: 'Oct 10, 2026',
        readTime: '4 min read',
        category: 'Graphics & WebGL',
        tags: ['Three.js', 'React Three Fiber', 'Draco GLTF', 'Shaders'],
        accentColor: '#f97316', // orange
        tagColor: 'border-orange-500/40 text-orange-300 bg-orange-950/30',
        heroImage: '/blogs/images/endurance_hero.png',
    },
    {
        slug: 'building-orion-orchestrator',
        title: 'Orion: Distributed ML Job Orchestrator',
        subtitle: 'Designing a durable Kubernetes-native job execution engine with Redis Streams priority queues, gRPC, and DAG pipelines.',
        date: 'Coming Soon',
        readTime: '8 min read',
        category: 'Distributed Systems',
        tags: ['Go', 'Kubernetes', 'Redis Streams', 'gRPC'],
        accentColor: '#22d3ee', // cyan
        tagColor: 'border-cyan-500/40 text-cyan-300 bg-cyan-950/30',
    },
    {
        slug: 'tileguard-geospatial-devtools',
        title: 'TileGuard: ESLint for Vector Tile Architecture',
        subtitle: 'Rule-based validation engine and automated schema enforcement for MapLibre styles and Mapbox vector tile specifications.',
        date: 'Coming Soon',
        readTime: '6 min read',
        category: 'DevTools & Geospatial',
        tags: ['TypeScript', 'MapLibre', 'Node.js', 'Vector Tiles'],
        accentColor: '#a3e635', // lime
        tagColor: 'border-lime-500/40 text-lime-300 bg-lime-950/30',
    },
];
