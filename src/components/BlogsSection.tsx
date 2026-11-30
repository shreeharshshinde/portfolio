import React, { useRef, useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowUpRight, Clock, BookOpen, ChevronLeft, ChevronRight } from 'lucide-react';
import { blogPosts, publishedPosts, type BlogPost } from '../data/blogs';

const CARD_WIDTH = 320;
const CARD_GAP = 24;
const CARD_STEP = CARD_WIDTH + CARD_GAP;

export const BlogsSection: React.FC = () => {
    const navigate = useNavigate();
    const trackRef = useRef<HTMLDivElement>(null);
    const [activeIndex, setActiveIndex] = useState(0);
    const [isDragging, setIsDragging] = useState(false);
    const dragStartX = useRef(0);
    const dragStartScroll = useRef(0);

    // Keep activeIndex in sync with scroll position
    const onScroll = useCallback(() => {
        const el = trackRef.current;
        if (!el) return;
        const index = Math.round(el.scrollLeft / CARD_STEP);
        setActiveIndex(Math.max(0, Math.min(index, blogPosts.length - 1)));
    }, []);

    useEffect(() => {
        const el = trackRef.current;
        if (!el) return;
        el.addEventListener('scroll', onScroll, { passive: true });
        return () => el.removeEventListener('scroll', onScroll);
    }, [onScroll]);

    const scrollTo = (index: number) => {
        const el = trackRef.current;
        if (!el) return;
        el.scrollTo({ left: index * CARD_STEP, behavior: 'smooth' });
    };

    // Mouse drag support
    const onMouseDown = (e: React.MouseEvent) => {
        setIsDragging(true);
        dragStartX.current = e.clientX;
        dragStartScroll.current = trackRef.current?.scrollLeft ?? 0;
    };
    const onMouseMove = (e: React.MouseEvent) => {
        if (!isDragging || !trackRef.current) return;
        const delta = dragStartX.current - e.clientX;
        trackRef.current.scrollLeft = dragStartScroll.current + delta;
    };
    const onMouseUp = () => {
        if (!isDragging) return;
        setIsDragging(false);
        // snap
        const el = trackRef.current;
        if (!el) return;
        const index = Math.round(el.scrollLeft / CARD_STEP);
        scrollTo(Math.max(0, Math.min(index, blogPosts.length - 1)));
    };

    const handleCardClick = (post: BlogPost, idx: number) => {
        if (idx !== activeIndex) {
            scrollTo(idx);
            return;
        }
        if (post.published) navigate(`/blogs/${post.slug}`);
    };

    // Padding so first and last cards can center
    const sidePad = `calc(50% - ${CARD_WIDTH / 2}px)`;

    return (
        <div className="relative bg-black text-white py-24 overflow-hidden select-none">
            {/* Background grid */}
            <div
                className="absolute inset-0 opacity-[0.06] pointer-events-none"
                style={{
                    backgroundImage: `
                        linear-gradient(rgba(249,115,22,0.3) 1px, transparent 1px),
                        linear-gradient(90deg, rgba(249,115,22,0.3) 1px, transparent 1px)
                    `,
                    backgroundSize: '40px 40px',
                }}
            />
            {/* Ambient glow follows active card color */}
            <div
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[300px] blur-[140px] pointer-events-none rounded-full transition-colors duration-700"
                style={{ backgroundColor: `${blogPosts[activeIndex]?.accentColor}18` }}
            />

            <div className="relative z-10">

                {/* ── Header ───────────────────────────────────────── */}
                <div className="container mx-auto px-6 max-w-4xl mb-10">
                    <div className="flex items-center gap-2 mb-4">
                        <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-orange-500/10 border border-orange-500/20 text-orange-400">
                            <BookOpen size={13} />
                            <span className="font-mono tracking-[0.25em] text-[11px] font-semibold">WRITING</span>
                        </div>
                        <span className="font-mono text-[11px] text-gray-600">
                            {publishedPosts.length} published
                        </span>
                    </div>
                    <h2 className="text-3xl md:text-5xl font-bold text-white tracking-tight mb-3">
                        Field Logs
                    </h2>
                    <p className="text-gray-400 text-sm font-sans leading-relaxed max-w-lg">
                        Technical write-ups on graphics programming, distributed systems, and developer tooling.
                    </p>
                </div>

                {/* ── Drum selector ─────────────────────────────────── */}
                <div className="relative">

                    {/* Left fade mask */}
                    <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-black to-transparent z-10 pointer-events-none" />
                    {/* Right fade mask */}
                    <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-black to-transparent z-10 pointer-events-none" />

                    {/* Prev / Next arrows */}
                    <button
                        onClick={() => scrollTo(Math.max(0, activeIndex - 1))}
                        disabled={activeIndex === 0}
                        className="absolute left-4 top-1/2 -translate-y-1/2 z-20 w-9 h-9 flex items-center justify-center rounded-full bg-white/5 border border-white/10 text-gray-400 hover:text-white hover:border-white/30 disabled:opacity-20 transition-all"
                    >
                        <ChevronLeft size={18} />
                    </button>
                    <button
                        onClick={() => scrollTo(Math.min(blogPosts.length - 1, activeIndex + 1))}
                        disabled={activeIndex === blogPosts.length - 1}
                        className="absolute right-4 top-1/2 -translate-y-1/2 z-20 w-9 h-9 flex items-center justify-center rounded-full bg-white/5 border border-white/10 text-gray-400 hover:text-white hover:border-white/30 disabled:opacity-20 transition-all"
                    >
                        <ChevronRight size={18} />
                    </button>

                    {/* Scrollable track */}
                    <div
                        ref={trackRef}
                        onMouseDown={onMouseDown}
                        onMouseMove={onMouseMove}
                        onMouseUp={onMouseUp}
                        onMouseLeave={onMouseUp}
                        className="no-scrollbar flex items-center gap-6 overflow-x-auto overflow-y-visible pb-6 pt-4"
                        style={{
                            scrollSnapType: 'x mandatory',
                            scrollbarWidth: 'none',
                            msOverflowStyle: 'none',
                            paddingLeft: sidePad,
                            paddingRight: sidePad,
                            cursor: isDragging ? 'grabbing' : 'grab',
                        }}
                    >
                        {blogPosts.map((post, idx) => {
                                const offset = idx - activeIndex;
                            // drum arc: rotate and scale based on distance from center
                            const absOffset = Math.abs(offset);
                            const rotateY = offset * 18;          // degrees
                            const scale = absOffset === 0 ? 1 : absOffset === 1 ? 0.88 : 0.76;
                            const translateZ = absOffset === 0 ? 0 : absOffset === 1 ? -40 : -80;
                            const opacity = absOffset === 0 ? 1 : absOffset === 1 ? 0.55 : 0.3;

                            return (
                                <div
                                    key={post.slug}
                                    onClick={() => handleCardClick(post, idx)}
                                    className="shrink-0 transition-all duration-500 ease-out"
                                    style={{
                                        width: CARD_WIDTH,
                                        scrollSnapAlign: 'center',
                                        transform: `perspective(1000px) rotateY(${rotateY}deg) scale(${scale}) translateZ(${translateZ}px)`,
                                        opacity,
                                        cursor: idx === activeIndex ? (post.published ? 'pointer' : 'default') : 'pointer',
                                    }}
                                >
                                    <div
                                        className="relative rounded-2xl border overflow-hidden transition-all duration-500"
                                        style={{
                                            borderColor: idx === activeIndex
                                                ? `${post.accentColor}60`
                                                : 'rgba(255,255,255,0.08)',
                                            boxShadow: idx === activeIndex
                                                ? `0 0 40px ${post.accentColor}20, 0 20px 60px rgba(0,0,0,0.6)`
                                                : '0 10px 40px rgba(0,0,0,0.4)',
                                            backgroundColor: 'rgba(9,9,11,0.95)',
                                        }}
                                    >
                                        {/* Hero image */}
                                        {post.heroImage && (
                                            <div className="relative h-40 overflow-hidden">
                                                <img
                                                    src={post.heroImage}
                                                    alt={post.title}
                                                    className="w-full h-full object-cover"
                                                    style={{ opacity: idx === activeIndex ? 0.6 : 0.3 }}
                                                />
                                                <div className="absolute inset-0 bg-gradient-to-b from-transparent to-zinc-950" />
                                            </div>
                                        )}

                                        {/* No hero: colored header strip */}
                                        {!post.heroImage && (
                                            <div
                                                className="h-1 w-full"
                                                style={{ backgroundColor: post.accentColor, opacity: idx === activeIndex ? 1 : 0.4 }}
                                            />
                                        )}

                                        {/* Card body */}
                                        <div className="p-6">
                                            {/* Category + status */}
                                            <div className="flex items-center justify-between mb-3">
                                                <span
                                                    className="font-mono text-[10px] tracking-widest uppercase font-semibold"
                                                    style={{ color: idx === activeIndex ? post.accentColor : '#6b7280' }}
                                                >
                                                    {post.category}
                                                </span>
                                                {!post.published ? (
                                                    <span className="font-mono text-[10px] text-gray-600 border border-white/10 px-2 py-0.5 rounded-full">
                                                        Upcoming
                                                    </span>
                                                ) : (
                                                    <div
                                                        className="w-2 h-2 rounded-full"
                                                        style={{
                                                            backgroundColor: post.accentColor,
                                                            boxShadow: idx === activeIndex ? `0 0 8px ${post.accentColor}` : 'none',
                                                        }}
                                                    />
                                                )}
                                            </div>

                                            {/* Title */}
                                            <h3 className="text-lg font-semibold leading-snug mb-2 text-white">
                                                {post.title}
                                            </h3>

                                            {/* Excerpt */}
                                            <p className="text-sm font-sans text-gray-400 leading-relaxed line-clamp-2 mb-5">
                                                {post.subtitle}
                                            </p>

                                            {/* Tags */}
                                            <div className="flex flex-wrap gap-1.5 mb-5">
                                                {post.tags.slice(0, 3).map((tag) => (
                                                    <span
                                                        key={tag}
                                                        className="font-mono text-[10px] px-2 py-0.5 rounded bg-white/[0.04] border border-white/10 text-gray-500"
                                                    >
                                                        {tag}
                                                    </span>
                                                ))}
                                            </div>

                                            {/* Footer */}
                                            <div className="flex items-center justify-between pt-4 border-t border-white/[0.08]">
                                                <div className="flex items-center gap-3 font-mono text-[11px] text-gray-600">
                                                    <span>{post.date}</span>
                                                    <span>·</span>
                                                    <span className="flex items-center gap-1">
                                                        <Clock size={10} />
                                                        {post.readTime}
                                                    </span>
                                                </div>

                                                {post.published && idx === activeIndex && (
                                                    <div
                                                        className="flex items-center gap-1.5 font-mono text-[11px] font-semibold tracking-wider uppercase transition-colors"
                                                        style={{ color: post.accentColor }}
                                                    >
                                                        <span>Read</span>
                                                        <ArrowUpRight size={13} />
                                                    </div>
                                                )}
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>

                {/* ── Dot indicators ────────────────────────────────── */}
                <div className="flex items-center justify-center gap-2 mt-2 mb-8">
                    {blogPosts.map((post, idx) => (
                        <button
                            key={post.slug}
                            onClick={() => scrollTo(idx)}
                            className="rounded-full transition-all duration-300"
                            style={{
                                width: idx === activeIndex ? 20 : 6,
                                height: 6,
                                backgroundColor: idx === activeIndex ? post.accentColor : 'rgba(255,255,255,0.15)',
                            }}
                        />
                    ))}
                </div>

                {/* ── "Scroll to see more" hint ─────────────────────── */}
                <div className="flex flex-col items-center gap-2 opacity-40">
                    <div className="flex items-center gap-3">
                        <div className="h-px w-16 bg-gradient-to-r from-transparent to-white/40" />
                        <span className="font-mono text-[10px] tracking-[0.25em] uppercase text-gray-500">
                            scroll to browse
                        </span>
                        <div className="h-px w-16 bg-gradient-to-l from-transparent to-white/40" />
                    </div>
                    {/* Animated scroll hint arrows */}
                    <div className="flex items-center gap-1 text-gray-600">
                        <ChevronLeft size={12} className="animate-bounce-x-reverse" />
                        <ChevronLeft size={12} className="opacity-60" style={{ animationDelay: '0.1s' }} />
                        <div className="w-8 h-px bg-white/20 mx-1" />
                        <ChevronRight size={12} className="opacity-60" style={{ animationDelay: '0.1s' }} />
                        <ChevronRight size={12} className="animate-bounce-x" />
                    </div>
                </div>

                {/* ── CTA ───────────────────────────────────────────── */}
                <div className="container mx-auto px-6 max-w-4xl mt-10 flex items-center justify-between">
                    <span className="font-mono text-xs text-gray-700">
                        {publishedPosts.length} of {blogPosts.length} entries published
                    </span>
                    <button
                        onClick={() => navigate('/blogs')}
                        className="group flex items-center gap-2 font-mono text-xs tracking-[0.15em] uppercase text-gray-400 hover:text-orange-400 transition-colors duration-200"
                    >
                        <span>All Posts</span>
                        <ArrowUpRight size={14} className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </button>
                </div>

            </div>
        </div>
    );
};

export default BlogsSection;
