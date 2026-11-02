import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { BookOpen, ArrowUpRight, Calendar, Clock, Layers } from 'lucide-react';
import { blogPosts, type BlogPost } from '../data/blogs';

export const BlogsSection: React.FC = () => {
    const navigate = useNavigate();
    const [isFanned, setIsFanned] = useState(false);
    const [activeCardIndex, setActiveCardIndex] = useState<number | null>(null);

    const handleCardClick = (post: BlogPost) => {
        if (post.date !== 'Coming Soon') {
            navigate(`/blogs/${post.slug}`);
        }
    };

    return (
        <div className="relative min-h-screen bg-black text-white font-mono py-24 overflow-hidden">
            {/* Background Grid Pattern matching portfolio theme */}
            <div
                className="absolute inset-0 opacity-[0.08] pointer-events-none"
                style={{
                    backgroundImage: `
                        linear-gradient(rgba(249, 115, 22, 0.25) 1px, transparent 1px),
                        linear-gradient(90deg, rgba(249, 115, 22, 0.25) 1px, transparent 1px)
                    `,
                    backgroundSize: '40px 40px',
                }}
            />

            {/* Ambient Warm Glow */}
            <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[750px] h-[400px] bg-orange-600/10 blur-[150px] pointer-events-none rounded-full" />

            <div className="relative z-10 container mx-auto px-6 max-w-5xl">

                {/* ── Section Header ─────────────────────────────────── */}
                <div className="flex flex-col items-center mb-16 text-center">
                    <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-orange-500/10 border border-orange-500/20 text-orange-400 mb-3">
                        <BookOpen size={14} className="animate-pulse" />
                        <span className="tracking-[0.3em] text-[11px] font-semibold">
                            ARTICLES & INSIGHTS
                        </span>
                    </div>

                    <h2 className="text-4xl md:text-6xl font-extrabold text-white tracking-tighter mb-4 uppercase bg-clip-text text-transparent bg-gradient-to-r from-white via-gray-200 to-gray-400">
                        Field Logs
                    </h2>

                    <p className="text-gray-400 text-sm max-w-lg font-sans mb-4">
                        Deep dives into graphics programming, distributed architectures, and developer tooling.
                    </p>

                    <div className="w-full max-w-xs h-px bg-gradient-to-r from-transparent via-orange-500/50 to-transparent" />

                    {/* Hint badge */}
                    <div className="mt-6 flex items-center gap-2 text-[11px] text-gray-500 font-mono tracking-widest uppercase">
                        <Layers size={13} className="text-orange-400 animate-bounce" />
                        <span>Hover deck to fan out articles</span>
                    </div>
                </div>

                {/* ── Fan-Out Stacked Card Deck ──────────────────────── */}
                <div
                    className="relative w-full transition-all duration-700 ease-out"
                    style={{
                        minHeight: isFanned ? '620px' : '360px',
                    }}
                    onMouseEnter={() => setIsFanned(true)}
                    onMouseLeave={() => {
                        setIsFanned(false);
                        setActiveCardIndex(null);
                    }}
                    onTouchStart={() => setIsFanned(!isFanned)}
                >
                    {blogPosts.map((post, index) => {
                        const isHovered = activeCardIndex === index;
                        const isClickable = post.date !== 'Coming Soon';

                        // Resting stacked positions (tiered cascade matching the user's sketch)
                        // Card 0: back (top-left offset)
                        // Card 1: middle (slight step down and right)
                        // Card 2: front (step down and right)
                        const idleY = index * 42; // vertical cascade
                        const idleX = index * 20; // horizontal stagger
                        const idleScale = 1 - (blogPosts.length - 1 - index) * 0.03;
                        const idleZ = (index + 1) * 10;

                        // Fanned out position: clean, separated rows
                        const fannedY = index * 185;
                        const fannedX = 0;
                        const fannedScale = isHovered ? 1.02 : 1.0;
                        const fannedZ = isHovered ? 50 : 20 + index;

                        const currentY = isFanned ? fannedY : idleY;
                        const currentX = isFanned ? fannedX : idleX;
                        const currentScale = isFanned ? fannedScale : idleScale;
                        const currentZ = isHovered ? 60 : isFanned ? fannedZ : idleZ;

                        return (
                            <div
                                key={post.slug}
                                onClick={() => handleCardClick(post)}
                                onMouseEnter={() => setActiveCardIndex(index)}
                                onMouseLeave={() => setActiveCardIndex(null)}
                                className={`absolute left-0 right-0 rounded-2xl border backdrop-blur-xl transition-all duration-500 ease-out overflow-hidden ${
                                    isClickable ? 'cursor-pointer' : 'cursor-default'
                                } ${
                                    isHovered
                                        ? 'border-orange-500/60 shadow-[0_10px_40px_rgba(249,115,22,0.25)]'
                                        : 'border-white/10 hover:border-white/20 shadow-[0_10px_30px_rgba(0,0,0,0.8)]'
                                }`}
                                style={{
                                    transform: `translate3d(${currentX}px, ${currentY}px, 0) scale(${currentScale})`,
                                    zIndex: currentZ,
                                    backgroundColor: 'rgba(10, 10, 12, 0.92)',
                                }}
                            >
                                {/* Background Image Glow if heroImage exists */}
                                {post.heroImage && (
                                    <div className="absolute right-0 top-0 bottom-0 w-1/2 opacity-20 pointer-events-none overflow-hidden">
                                        <img
                                            src={post.heroImage}
                                            alt={post.title}
                                            className="w-full h-full object-cover mix-blend-screen"
                                        />
                                        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/80 to-transparent" />
                                    </div>
                                )}

                                {/* Colored left status bar */}
                                <div
                                    className="absolute left-0 top-0 bottom-0 w-1.5 transition-all duration-300"
                                    style={{
                                        backgroundColor: post.accentColor,
                                        opacity: isHovered ? 1 : 0.6,
                                    }}
                                />

                                {/* Card Content */}
                                <div className="p-6 md:p-8 pl-8 md:pl-10 relative z-10">
                                    {/* Top Bar: Category & Date */}
                                    <div className="flex items-center justify-between mb-3">
                                        <div className="flex items-center gap-3">
                                            <span
                                                className={`text-[11px] font-bold tracking-wider uppercase px-2.5 py-0.5 rounded border ${post.tagColor}`}
                                            >
                                                {post.category}
                                            </span>
                                            {post.date === 'Coming Soon' && (
                                                <span className="text-[10px] text-gray-400 border border-white/10 px-2 py-0.5 rounded-full tracking-widest font-mono">
                                                    UPCOMING
                                                </span>
                                            )}
                                        </div>

                                        <div className="flex items-center gap-4 text-xs text-gray-400 font-mono">
                                            <span className="flex items-center gap-1.5">
                                                <Calendar size={13} />
                                                {post.date}
                                            </span>
                                            <span className="hidden sm:flex items-center gap-1.5">
                                                <Clock size={13} />
                                                {post.readTime}
                                            </span>
                                        </div>
                                    </div>

                                    {/* Title & Arrow */}
                                    <div className="flex items-start justify-between gap-4 mb-2">
                                        <h3
                                            className={`text-xl md:text-2xl font-bold tracking-tight transition-colors duration-300 ${
                                                isHovered ? 'text-orange-200' : 'text-white'
                                            }`}
                                        >
                                            {post.title}
                                        </h3>

                                        {isClickable && (
                                            <div
                                                className={`p-2 rounded-full border transition-all duration-300 flex-shrink-0 ${
                                                    isHovered
                                                        ? 'bg-orange-500 text-black border-orange-400 rotate-45'
                                                        : 'bg-white/5 border-white/10 text-gray-400'
                                                }`}
                                            >
                                                <ArrowUpRight size={16} />
                                            </div>
                                        )}
                                    </div>

                                    {/* Subtitle */}
                                    <p className="text-gray-400 text-xs md:text-sm leading-relaxed max-w-2xl font-sans mb-4 line-clamp-2">
                                        {post.subtitle}
                                    </p>

                                    {/* Tech Tags */}
                                    <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-white/5">
                                        {post.tags.map((tag, i) => (
                                            <span
                                                key={i}
                                                className="text-[11px] px-2 py-0.5 rounded bg-white/[0.04] border border-white/10 text-gray-400 font-mono"
                                            >
                                                {tag}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>

                {/* ── Footer CTA ────────────────────────────────────── */}
                <div className="text-center mt-16 relative z-20">
                    <button
                        onClick={() => navigate('/blogs')}
                        className="inline-flex items-center gap-3 px-8 py-3.5 rounded-xl border border-white/10 bg-zinc-900/80 hover:bg-orange-500/10 hover:border-orange-500/50 text-gray-200 hover:text-orange-300 transition-all duration-300 tracking-[0.15em] text-xs font-bold uppercase shadow-lg backdrop-blur-sm group"
                    >
                        <BookOpen size={16} className="transition-transform duration-300 group-hover:scale-110" />
                        <span>Discover All Blogs</span>
                        <ArrowUpRight size={15} className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </button>
                </div>

            </div>
        </div>
    );
};

export default BlogsSection;
