import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowUpRight, Clock, Calendar, ArrowLeft, BookOpen } from 'lucide-react';
import { Header } from '../components/Header';
import { blogPosts, publishedPosts, upcomingPosts, type BlogPost } from '../data/blogs';

const blogNavLinks = [
    { id: 'home',     title: 'Home' },
    { id: 'about',    title: 'About' },
    { id: 'skills',   title: 'Skills' },
    { id: 'projects', title: 'Projects' },
    { id: 'contact',  title: 'Contact' },
    { id: 'blogs',    title: 'Blogs', path: '/blogs' },
];

type Filter = 'all' | 'published' | 'upcoming';

/* ─────────────────────────────────────────────────────────────
   Single post row — animates in with a staggered delay
───────────────────────────────────────────────────────────── */
interface PostRowProps {
    post: BlogPost;
    index: number;
    visible: boolean;
    onClick: () => void;
}

const PostRow: React.FC<PostRowProps> = ({ post, index, visible, onClick }) => {
    const Icon = post.icon;

    return (
        <article
            onClick={onClick}
            className={`group relative flex items-start gap-5 py-7 -mx-5 px-5 rounded-xl border border-transparent
                transition-all duration-700 ease-out
                ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}
                ${post.published
                    ? 'cursor-pointer hover:border-white/[0.07] hover:bg-white/[0.025]'
                    : 'cursor-default'
                }`}
            style={{ transitionDelay: visible ? `${index * 80}ms` : '0ms' }}
        >
            {/* Left accent bar — slides in from left */}
            <div
                className="absolute left-0 top-6 bottom-6 w-0.5 rounded-full transition-all duration-500 opacity-0 group-hover:opacity-100"
                style={{ backgroundColor: post.accentColor }}
            />

            {/* Icon */}
            <div
                className="shrink-0 w-12 h-12 rounded-xl flex items-center justify-center border transition-all duration-300 mt-0.5 group-hover:scale-105"
                style={{
                    backgroundColor: post.published ? `${post.accentColor}15` : 'rgba(255,255,255,0.03)',
                    borderColor:      post.published ? `${post.accentColor}30` : 'rgba(255,255,255,0.08)',
                    boxShadow: post.published ? `0 0 0 0px ${post.accentColor}00` : 'none',
                }}
                onMouseEnter={e => {
                    if (post.published)
                        (e.currentTarget as HTMLElement).style.boxShadow = `0 0 20px ${post.accentColor}30`;
                }}
                onMouseLeave={e => {
                    (e.currentTarget as HTMLElement).style.boxShadow = 'none';
                }}
            >
                <Icon
                    size={20}
                    style={{ color: post.published ? post.accentColor : '#4b5563' }}
                    strokeWidth={1.5}
                />
            </div>

            {/* Body */}
            <div className="flex-1 min-w-0">
                {/* Category & Badges */}
                <div className="flex flex-wrap items-center gap-2 mb-1.5">
                    <span
                        className="font-mono text-[10px] tracking-widest uppercase font-semibold"
                        style={{ color: post.published ? post.accentColor : '#4b5563' }}
                    >
                        {post.category}
                    </span>
                    {post.source === 'Medium' && (
                        <span className="font-mono text-[9px] font-semibold tracking-wider text-emerald-400 bg-emerald-500/10 border border-emerald-500/30 px-2 py-0.5 rounded-full uppercase flex items-center gap-1">
                            <span className="w-1 h-1 rounded-full bg-emerald-400 animate-pulse" />
                            Medium
                        </span>
                    )}
                    {post.claps ? (
                        <span className="font-mono text-[9px] font-semibold text-amber-300 bg-amber-500/10 border border-amber-500/20 px-2 py-0.5 rounded-full flex items-center gap-1">
                            <span>👏</span> {post.claps}
                        </span>
                    ) : null}
                    {!post.published && (
                        <span className="font-mono text-[10px] text-gray-600 border border-white/10 px-2 py-0.5 rounded-full tracking-widest uppercase">
                            Upcoming
                        </span>
                    )}
                </div>

                {/* Title */}
                <h2 className={`text-xl font-semibold leading-snug mb-2 transition-colors duration-200 ${
                    post.published ? 'text-white group-hover:text-orange-100' : 'text-gray-500'
                }`}>
                    {post.title}
                </h2>

                {/* Excerpt */}
                <p className={`font-sans text-sm leading-relaxed line-clamp-2 mb-4 ${
                    post.published ? 'text-gray-400 group-hover:text-gray-300' : 'text-gray-600'
                } transition-colors duration-200`}>
                    {post.subtitle}
                </p>

                {/* Meta */}
                <div className="flex flex-wrap items-center gap-x-4 gap-y-2 font-mono text-[11px] text-gray-600">
                    <span className="flex items-center gap-1.5">
                        <Calendar size={11} />
                        {post.date}
                    </span>
                    <span className="text-gray-700">·</span>
                    <span className="flex items-center gap-1.5">
                        <Clock size={11} />
                        {post.readTime}
                    </span>
                    <span className="text-gray-700">·</span>
                    <div className="flex items-center gap-2">
                        {post.tags.slice(0, 3).map((tag) => (
                            <span
                                key={tag}
                                className="px-2 py-0.5 rounded bg-white/[0.04] border border-white/[0.07] text-gray-500 transition-colors duration-200 group-hover:border-white/15 group-hover:text-gray-400"
                            >
                                {tag}
                            </span>
                        ))}
                    </div>
                </div>
            </div>

            {/* Arrow */}
            {post.published && (
                <div className="shrink-0 mt-1 flex items-center gap-1.5 transition-all duration-200 opacity-60 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                    {post.externalUrl ? (
                        <span className="hidden group-hover:inline-block font-mono text-[10px] text-gray-400">Medium</span>
                    ) : null}
                    <ArrowUpRight size={16} style={{ color: post.accentColor }} />
                </div>
            )}
        </article>
    );
};

/* ─────────────────────────────────────────────────────────────
   Main page
───────────────────────────────────────────────────────────── */
const BlogFeed: React.FC = () => {
    const navigate = useNavigate();
    const [filter, setFilter]         = useState<Filter>('all');
    const [headerVisible, setHeaderVisible] = useState(false);
    const [listVisible,   setListVisible]   = useState(false);
    const [listKey,       setListKey]       = useState(0); // forces re-mount on filter change

    // Stagger header then list
    useEffect(() => {
        const t1 = setTimeout(() => setHeaderVisible(true), 80);
        const t2 = setTimeout(() => setListVisible(true),   280);
        return () => { clearTimeout(t1); clearTimeout(t2); };
    }, []);

    const changeFilter = (f: Filter) => {
        if (f === filter) return;
        setListVisible(false);
        setTimeout(() => {
            setFilter(f);
            setListKey(k => k + 1);
            setListVisible(true);
        }, 200);
    };

    const visiblePosts: BlogPost[] =
        filter === 'published' ? publishedPosts :
        filter === 'upcoming'  ? upcomingPosts  :
        blogPosts;

    return (
        <div className="min-h-screen bg-black text-white antialiased overflow-x-hidden">
            <Header navLinks={blogNavLinks} activeSection="blogs" />

            {/* Fixed background grid */}
            <div
                className="fixed inset-0 opacity-[0.055] pointer-events-none"
                style={{
                    backgroundImage: `
                        linear-gradient(rgba(249,115,22,0.25) 1px, transparent 1px),
                        linear-gradient(90deg, rgba(249,115,22,0.25) 1px, transparent 1px)
                    `,
                    backgroundSize: '40px 40px',
                }}
            />

            {/* Ambient top glow */}
            <div className="fixed top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-orange-500/5 blur-[120px] pointer-events-none" />

            <div className="relative z-10 max-w-3xl mx-auto px-6 pt-32 pb-28">

                {/* ── Back link ─────────────────────────────── */}
                <div
                    className={`transition-all duration-500 ease-out mb-10 ${
                        headerVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-4'
                    }`}
                >
                    <button
                        onClick={() => navigate('/')}
                        className="group flex items-center gap-1.5 font-mono text-xs text-gray-600 hover:text-orange-400 transition-colors"
                    >
                        <ArrowLeft size={13} className="transition-transform duration-200 group-hover:-translate-x-1" />
                        <span>Back to Home</span>
                    </button>
                </div>

                {/* ── Page header ───────────────────────────── */}
                <div
                    className={`transition-all duration-600 ease-out mb-10 ${
                        headerVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
                    }`}
                    style={{ transitionDelay: '50ms' }}
                >
                    {/* Label */}
                    <div className="flex items-center gap-2 mb-5">
                        <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-orange-500/10 border border-orange-500/20 text-orange-400">
                            <BookOpen size={13} />
                            <span className="font-mono tracking-[0.25em] text-[11px] font-semibold">WRITING</span>
                        </div>
                    </div>

                    {/* Title — each word fades in */}
                    <h1 className="text-4xl md:text-6xl font-bold text-white tracking-tight mb-4 overflow-hidden">
                        {['Field', 'Logs'].map((word, i) => (
                            <span
                                key={word}
                                className="inline-block mr-4 transition-all duration-700 ease-out"
                                style={{
                                    transitionDelay:  `${100 + i * 80}ms`,
                                    opacity:    headerVisible ? 1 : 0,
                                    transform:  headerVisible ? 'translateY(0)' : 'translateY(100%)',
                                }}
                            >
                                {word}
                            </span>
                        ))}
                    </h1>

                    <p
                        className="text-gray-400 font-sans text-base leading-relaxed max-w-lg transition-all duration-500 ease-out"
                        style={{ transitionDelay: '260ms', opacity: headerVisible ? 1 : 0, transform: headerVisible ? 'none' : 'translateY(8px)' }}
                    >
                        Technical write-ups on graphics programming, distributed systems, and developer tooling.
                    </p>
                </div>

                {/* ── Animated divider line ─────────────────── */}
                <div
                    className="h-px bg-gradient-to-r from-orange-500/50 via-white/10 to-transparent mb-8 transition-all duration-700 ease-out origin-left"
                    style={{ transitionDelay: '300ms', transform: headerVisible ? 'scaleX(1)' : 'scaleX(0)' }}
                />

                {/* ── Filter tabs ───────────────────────────── */}
                <div
                    className={`flex items-center gap-1 mb-8 p-1 bg-white/[0.04] border border-white/10 rounded-lg w-fit font-mono text-xs transition-all duration-500 ease-out ${
                        headerVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-3'
                    }`}
                    style={{ transitionDelay: '350ms' }}
                >
                    {(['all', 'published', 'upcoming'] as Filter[]).map((f) => {
                        const count =
                            f === 'all'       ? blogPosts.length      :
                            f === 'published' ? publishedPosts.length :
                                               upcomingPosts.length;
                        const active = filter === f;
                        return (
                            <button
                                key={f}
                                onClick={() => changeFilter(f)}
                                className={`relative px-4 py-1.5 rounded-md capitalize tracking-wider transition-all duration-250 flex items-center gap-2 overflow-hidden ${
                                    active ? 'text-orange-200' : 'text-gray-500 hover:text-gray-300'
                                }`}
                            >
                                {/* Active background */}
                                <span
                                    className={`absolute inset-0 rounded-md border transition-all duration-250 ${
                                        active
                                            ? 'bg-orange-500/20 border-orange-500/30 opacity-100'
                                            : 'bg-transparent border-transparent opacity-0'
                                    }`}
                                />
                                <span className="relative z-10">{f}</span>
                                <span className={`relative z-10 text-[10px] transition-colors duration-200 ${active ? 'text-orange-400' : 'text-gray-700'}`}>
                                    {count}
                                </span>
                            </button>
                        );
                    })}
                </div>

                {/* ── Post list ─────────────────────────────── */}
                <div key={listKey} className="divide-y divide-white/[0.06]">
                    {visiblePosts.map((post, idx) => (
                        <PostRow
                            key={post.slug}
                            post={post}
                            index={idx}
                            visible={listVisible}
                            onClick={() => {
                                if (!post.published) return;
                                if (post.externalUrl) {
                                    window.open(post.externalUrl, '_blank', 'noopener,noreferrer');
                                } else {
                                    navigate(`/blogs/${post.slug}`);
                                }
                            }}
                        />
                    ))}
                </div>

                {/* ── Footer ────────────────────────────────── */}
                <div
                    className={`mt-10 flex items-center justify-center gap-3 transition-all duration-500 ease-out ${
                        listVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
                    }`}
                    style={{ transitionDelay: `${visiblePosts.length * 80 + 200}ms` }}
                >
                    <div className="h-px flex-1 bg-gradient-to-r from-transparent to-white/10" />
                    <span className="font-mono text-[11px] text-gray-700 whitespace-nowrap">
                        {publishedPosts.length} published · {upcomingPosts.length} coming soon
                    </span>
                    <div className="h-px flex-1 bg-gradient-to-l from-transparent to-white/10" />
                </div>

            </div>
        </div>
    );
};

export default BlogFeed;
