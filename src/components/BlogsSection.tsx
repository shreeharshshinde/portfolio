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
        <div className="relative bg-black text-white font-mono py-24 overflow-hidden">
            {/* Background Grid Pattern */}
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
            <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[350px] bg-orange-600/10 blur-[140px] pointer-events-none rounded-full" />

            <div className="relative z-10 container mx-auto px-6 max-w-5xl">

                {/* ── Section Header ─────────────────────────────────── */}
                <div className="flex flex-col items-center mb-14 text-center">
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
                    <div className="mt-5 flex items-center gap-2 text-[11px] text-gray-500 font-mono tracking-widest uppercase">
                        <Layers size={13} className="text-orange-400" />
                        <span>Hover deck to fan out articles</span>
                    </div>
                </div>

                {/* ── Fixed-Height Stable Deck Container (Zero Layout Shift) ── */}
                <div
                    className="relative w-full h-[470px] select-none"
                    onMouseEnter={() => setIsFanned(true)}
                    onMouseLeave={() => {
                        setIsFanned(false);
                        setActiveCardIndex(null);
                    }}
                    onTouchStart={() => setIsFanned(prev => !prev)}
                >
                    {blogPosts.map((post, index) => {
                        const isHovered = activeCardIndex === index;
                        const isClickable = post.date !== 'Coming Soon';

                        // Resting tiered cascade (matching sketch)
                        const idleY = index * 46;
                        const idleX = index * 18;
                        const idleScale = 1 - (blogPosts.length - 1 - index) * 0.025;
                        const idleZ = index + 1;

                        // Fanned out positions — smooth, non-overlapping rows within the same 470px box
                        const fannedY = index * 148;
                        const fannedX = 0;
                        const fannedScale = isHovered ? 1.015 : 1.0;
                        const fannedZ = isHovered ? 30 : 10 + index;

                        const currentY = isFanned ? fannedY : idleY;
                        const currentX = isFanned ? fannedX : idleX;
                        const currentScale = isFanned ? fannedScale : idleScale;
                        const currentZ = isHovered ? 40 : (isFanned ? fannedZ : idleZ);

                        return (
                            <div
                                key={post.slug}
                                onClick={() => handleCardClick(post)}
                                onMouseEnter={() => isFanned && setActiveCardIndex(index)}
                                onMouseLeave={() => isFanned && setActiveCardIndex(null)}
                                className={`absolute left-0 right-0 rounded-xl border backdrop-blur-xl overflow-hidden transition-all duration-400 ease-[cubic-bezier(0.2,0.8,0.2,1)] ${
                                    isClickable ? 'cursor-pointer' : 'cursor-default'
                                } ${
                                    isHovered
                                        ? 'border-orange-500/70 shadow-[0_12px_35px_rgba(249,115,22,0.25)]'
                                        : 'border-white/10 hover:border-white/20 shadow-[0_8px_25px_rgba(0,0,0,0.7)]'
                                }`}
                                style={{
                                    transform: `translate3d(${currentX}px, ${currentY}px, 0) scale(${currentScale})`,
                                    zIndex: currentZ,
                                    backgroundColor: 'rgba(12, 12, 14, 0.94)',
                                    height: '136px',
                                    willChange: 'transform',
                                }}
                            >
                                {/* Hero Image Glow on the right side if available */}
                                {post.heroImage && (
                                    <div className="absolute right-0 top-0 bottom-0 w-1/3 opacity-25 pointer-events-none overflow-hidden">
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

                                {/* Card Body */}
                                <div className="p-5 pl-7 pr-6 flex flex-col justify-between h-full relative z-10">
                                    {/* Top Line: Category & Meta */}
                                    <div className="flex items-center justify-between">
                                        <div className="flex items-center gap-2">
                                            <span
                                                className={`text-[10px] font-bold tracking-wider uppercase px-2 py-0.5 rounded border ${post.tagColor}`}
                                            >
                                                {post.category}
                                            </span>
                                            {post.date === 'Coming Soon' && (
                                                <span className="text-[9px] text-gray-500 border border-white/10 px-2 py-0.5 rounded-full tracking-widest font-mono">
                                                    UPCOMING
                                                </span>
                                            )}
                                        </div>

                                        <div className="flex items-center gap-3 text-[11px] text-gray-400 font-mono">
                                            <span className="flex items-center gap-1">
                                                <Calendar size={12} />
                                                {post.date}
                                            </span>
                                            <span className="hidden sm:flex items-center gap-1">
                                                <Clock size={12} />
                                                {post.readTime}
                                            </span>
                                        </div>
                                    </div>

                                    {/* Middle Line: Title & CTA Button */}
                                    <div className="flex items-center justify-between gap-4">
                                        <h3
                                            className={`text-base md:text-lg font-bold tracking-tight line-clamp-1 transition-colors duration-200 ${
                                                isHovered ? 'text-orange-200' : 'text-white'
                                            }`}
                                        >
                                            {post.title}
                                        </h3>

                                        {isClickable && (
                                            <div
                                                className={`p-1.5 rounded-full border transition-all duration-200 flex-shrink-0 ${
                                                    isHovered
                                                        ? 'bg-orange-500 text-black border-orange-400'
                                                        : 'bg-white/5 border-white/10 text-gray-400'
                                                }`}
                                            >
                                                <ArrowUpRight size={14} className={isHovered ? 'translate-x-0.5 -translate-y-0.5 transition-transform' : ''} />
                                            </div>
                                        )}
                                    </div>

                                    {/* Bottom Line: Subtitle & Tech Tags */}
                                    <div className="flex items-center justify-between gap-4">
                                        <p className="text-gray-400 text-xs font-sans line-clamp-1 max-w-xl">
                                            {post.subtitle}
                                        </p>

                                        <div className="hidden md:flex items-center gap-1.5 flex-shrink-0">
                                            {post.tags.slice(0, 3).map((tag, i) => (
                                                <span
                                                    key={i}
                                                    className="text-[10px] px-2 py-0.5 rounded bg-white/[0.04] border border-white/10 text-gray-400 font-mono"
                                                >
                                                    {tag}
                                                </span>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>

                {/* ── Footer CTA (Never Moves, 100% Stable) ───────────── */}
                <div className="text-center mt-12 relative z-20">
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
