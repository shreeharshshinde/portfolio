import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowUpRight, Clock, Calendar, ArrowLeft } from 'lucide-react';
import { Header } from '../components/Header';
import { blogPosts, publishedPosts, upcomingPosts, type BlogPost } from '../data/blogs';

const blogNavLinks = [
    { id: 'home', title: 'Home' },
    { id: 'about', title: 'About' },
    { id: 'skills', title: 'Skills' },
    { id: 'projects', title: 'Projects' },
    { id: 'contact', title: 'Contact' },
    { id: 'blogs', title: 'Blogs', path: '/blogs' },
];

type Filter = 'all' | 'published' | 'upcoming';

const BlogFeed: React.FC = () => {
    const navigate = useNavigate();
    const [filter, setFilter] = useState<Filter>('all');

    const visiblePosts: BlogPost[] =
        filter === 'published' ? publishedPosts :
        filter === 'upcoming'  ? upcomingPosts  :
        blogPosts;

    const handleCardClick = (post: BlogPost) => {
        if (post.published) navigate(`/blogs/${post.slug}`);
    };

    return (
        <div className="min-h-screen bg-black text-white antialiased">
            <Header navLinks={blogNavLinks} activeSection="blogs" />

            {/* Subtle background */}
            <div
                className="fixed inset-0 opacity-[0.05] pointer-events-none"
                style={{
                    backgroundImage: `
                        linear-gradient(rgba(249,115,22,0.3) 1px, transparent 1px),
                        linear-gradient(90deg, rgba(249,115,22,0.3) 1px, transparent 1px)
                    `,
                    backgroundSize: '40px 40px',
                }}
            />

            <div className="relative z-10 max-w-3xl mx-auto px-6 pt-32 pb-24">

                {/* Back link */}
                <button
                    onClick={() => navigate('/')}
                    className="group flex items-center gap-1.5 font-mono text-xs text-gray-600 hover:text-orange-400 transition-colors mb-10"
                >
                    <ArrowLeft size={13} className="transition-transform duration-200 group-hover:-translate-x-0.5" />
                    <span>Home</span>
                </button>

                {/* Page header */}
                <div className="mb-10">
                    <h1 className="text-4xl md:text-5xl font-bold text-white tracking-tight mb-3">
                        Writing
                    </h1>
                    <p className="text-gray-400 font-sans text-base leading-relaxed max-w-lg">
                        Technical articles on graphics programming, distributed systems, and developer tooling.
                    </p>
                </div>

                {/* Filter tabs */}
                <div className="flex items-center gap-1 mb-8 p-1 bg-white/[0.04] border border-white/10 rounded-lg w-fit font-mono text-xs">
                    {(['all', 'published', 'upcoming'] as Filter[]).map((f) => {
                        const count = f === 'all' ? blogPosts.length : f === 'published' ? publishedPosts.length : upcomingPosts.length;
                        return (
                            <button
                                key={f}
                                onClick={() => setFilter(f)}
                                className={`px-4 py-1.5 rounded-md capitalize tracking-wider transition-all duration-200 flex items-center gap-2 ${
                                    filter === f
                                        ? 'bg-orange-500/20 text-orange-300 border border-orange-500/30'
                                        : 'text-gray-500 hover:text-gray-300'
                                }`}
                            >
                                {f}
                                <span className={`text-[10px] ${filter === f ? 'text-orange-400' : 'text-gray-700'}`}>
                                    {count}
                                </span>
                            </button>
                        );
                    })}
                </div>

                {/* Divider */}
                <div className="h-px bg-white/10 mb-2" />

                {/* Post list */}
                <div className="divide-y divide-white/[0.07]">
                    {visiblePosts.map((post) => {
                        const Icon = post.icon;
                        return (
                            <article
                                key={post.slug}
                                onClick={() => handleCardClick(post)}
                                className={`group flex items-start gap-5 py-8 -mx-4 px-4 rounded-lg transition-colors duration-200 ${
                                    post.published
                                        ? 'cursor-pointer hover:bg-white/[0.025]'
                                        : 'cursor-default'
                                }`}
                            >
                                {/* Icon */}
                                <div
                                    className="shrink-0 w-12 h-12 rounded-xl flex items-center justify-center border mt-0.5"
                                    style={{
                                        backgroundColor: post.published ? `${post.accentColor}15` : 'rgba(255,255,255,0.03)',
                                        borderColor: post.published ? `${post.accentColor}25` : 'rgba(255,255,255,0.08)',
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
                                    {/* Category + badge */}
                                    <div className="flex items-center gap-2 mb-2">
                                        <span
                                            className="font-mono text-[11px] tracking-widest uppercase font-semibold"
                                            style={{ color: post.published ? post.accentColor : '#4b5563' }}
                                        >
                                            {post.category}
                                        </span>
                                        {!post.published && (
                                            <span className="font-mono text-[10px] text-gray-600 border border-white/10 px-2 py-0.5 rounded-full tracking-widest uppercase">
                                                Upcoming
                                            </span>
                                        )}
                                    </div>

                                    {/* Title */}
                                    <h2
                                        className={`text-xl font-semibold leading-snug mb-2 transition-colors duration-200 ${
                                            post.published
                                                ? 'text-white group-hover:text-orange-100'
                                                : 'text-gray-500'
                                        }`}
                                    >
                                        {post.title}
                                    </h2>

                                    {/* Excerpt */}
                                    <p className={`font-sans text-sm leading-relaxed mb-4 line-clamp-2 ${
                                        post.published ? 'text-gray-400' : 'text-gray-600'
                                    }`}>
                                        {post.subtitle}
                                    </p>

                                    {/* Meta row */}
                                    <div className="flex items-center gap-4 font-mono text-[11px] text-gray-600">
                                        <span className="flex items-center gap-1.5">
                                            <Calendar size={11} />
                                            {post.date}
                                        </span>
                                        <span>·</span>
                                        <span className="flex items-center gap-1.5">
                                            <Clock size={11} />
                                            {post.readTime}
                                        </span>
                                        <span>·</span>
                                        <div className="flex items-center gap-1.5">
                                            {post.tags.slice(0, 2).map((tag) => (
                                                <span key={tag}>{tag}</span>
                                            ))}
                                        </div>
                                    </div>
                                </div>

                                {/* Arrow */}
                                {post.published && (
                                    <div className="shrink-0 mt-1">
                                        <ArrowUpRight
                                            size={16}
                                            className="text-gray-700 transition-all duration-200 group-hover:text-orange-400 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                                        />
                                    </div>
                                )}
                            </article>
                        );
                    })}
                </div>

                <div className="h-px bg-white/10 mt-2" />

                {/* Footer count */}
                <p className="font-mono text-xs text-gray-700 mt-6 text-center">
                    {publishedPosts.length} published · {upcomingPosts.length} coming soon
                </p>

            </div>
        </div>
    );
};

export default BlogFeed;
