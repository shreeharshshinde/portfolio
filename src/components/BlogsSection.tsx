import React from 'react';
import { useNavigate } from 'react-router-dom';
import { BookOpen, ArrowUpRight, Calendar, Clock, Sparkles } from 'lucide-react';
import { blogPosts, type BlogPost } from '../data/blogs';

export const BlogsSection: React.FC = () => {
    const navigate = useNavigate();
    const [featured, ...sidePosts] = blogPosts;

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

            {/* Ambient Radial Glow */}
            <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[850px] h-[450px] bg-orange-600/10 blur-[160px] pointer-events-none rounded-full" />

            <div className="relative z-10 container mx-auto px-6 max-w-7xl">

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

                    <p className="text-gray-400 text-sm max-w-xl font-sans mb-4">
                        Deep dives into graphics programming, distributed architectures, and developer tooling.
                    </p>

                    <div className="w-full max-w-md h-px bg-gradient-to-r from-transparent via-orange-500/50 to-transparent" />
                </div>

                {/* ── Editorial Bento Grid ───────────────────────────── */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch mb-14">

                    {/* ── Left Column: Featured Visual Hero Card (7 cols) ── */}
                    {featured && (
                        <div
                            onClick={() => handleCardClick(featured)}
                            className={`lg:col-span-7 group relative flex flex-col justify-between rounded-2xl border border-white/10 ${featured.theme.cardBorderHover} ${featured.theme.cardShadowHover} bg-zinc-950/90 backdrop-blur-xl overflow-hidden cursor-pointer transition-all duration-500 hover:-translate-y-1`}
                            style={{ minHeight: '500px' }}
                        >
                            {/* Full-bleed Hero Visual */}
                            {featured.heroImage && (
                                <div className="absolute inset-0 overflow-hidden">
                                    <img
                                        src={featured.heroImage}
                                        alt={featured.title}
                                        className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105 opacity-35 group-hover:opacity-45"
                                    />
                                    {/* Vignette Gradients for readability */}
                                    <div className="absolute inset-0 bg-gradient-to-t from-black via-black/75 to-black/30" />
                                    <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-transparent to-black/30" />
                                </div>
                            )}

                            {/* Corner bracket accents */}
                            <div className={`absolute top-0 left-0 w-3.5 h-3.5 border-t-2 border-l-2 border-white/20 ${featured.theme.cornerColor} transition-colors duration-300`} />
                            <div className={`absolute top-0 right-0 w-3.5 h-3.5 border-t-2 border-r-2 border-white/20 ${featured.theme.cornerColor} transition-colors duration-300`} />
                            <div className={`absolute bottom-0 left-0 w-3.5 h-3.5 border-b-2 border-l-2 border-white/20 ${featured.theme.cornerColor} transition-colors duration-300`} />
                            <div className={`absolute bottom-0 right-0 w-3.5 h-3.5 border-b-2 border-r-2 border-white/20 ${featured.theme.cornerColor} transition-colors duration-300`} />

                            {/* Neon scanline accent bar on hover */}
                            <div className={`absolute bottom-0 left-0 h-[2px] ${featured.theme.barBg} transition-all duration-500 w-0 group-hover:w-full`} />

                            {/* Hero Card Top Bar */}
                            <div className="relative z-10 p-6 md:p-8 flex items-center justify-between">
                                <div className="flex items-center gap-2.5">
                                    <span className="flex items-center gap-1.5 px-3 py-1 rounded-md bg-orange-500 text-black text-[10px] font-black tracking-widest uppercase shadow-md">
                                        <Sparkles size={11} />
                                        FEATURED
                                    </span>
                                    <span className={`text-[11px] font-mono border px-3 py-1 rounded-md ${featured.theme.categoryBadge}`}>
                                        {featured.category}
                                    </span>
                                </div>

                                <div className="flex items-center gap-3 text-xs text-gray-400 font-mono">
                                    <span className="flex items-center gap-1.5">
                                        <Calendar size={13} />
                                        {featured.date}
                                    </span>
                                    <span className="hidden sm:flex items-center gap-1.5">
                                        <Clock size={13} />
                                        {featured.readTime}
                                    </span>
                                </div>
                            </div>

                            {/* Hero Card Bottom Content */}
                            <div className="relative z-10 p-6 md:p-8 pt-16">
                                <h3 className={`text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-white ${featured.theme.titleHover} transition-colors duration-300 mb-4 leading-tight`}>
                                    {featured.title}
                                </h3>

                                <p className="text-gray-300 text-sm md:text-base leading-relaxed max-w-2xl font-sans mb-6 line-clamp-3">
                                    {featured.subtitle}
                                </p>

                                <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-white/10">
                                    {/* Tech Stack Pills */}
                                    <div className="flex flex-wrap gap-2">
                                        {featured.tags.map((tag, i) => (
                                            <span
                                                key={i}
                                                className={`text-xs px-2.5 py-1 rounded-md bg-white/5 border border-white/10 text-gray-300 font-mono ${featured.theme.tagHover} transition-colors`}
                                            >
                                                {tag}
                                            </span>
                                        ))}
                                    </div>

                                    {/* Action link */}
                                    <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-orange-400 group-hover:text-orange-300 transition-colors">
                                        <span>Read Article</span>
                                        <ArrowUpRight size={16} className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* ── Right Column: 2 Flashy Tech Reading Cards (5 cols) ─── */}
                    <div className="lg:col-span-5 flex flex-col justify-between gap-6">
                        {sidePosts.map((post) => {
                            const isClickable = post.date !== 'Coming Soon';
                            const t = post.theme;
                            const Icon = post.icon;

                            return (
                                <div
                                    key={post.slug}
                                    onClick={() => handleCardClick(post)}
                                    className={`group relative flex flex-col justify-between p-6 md:p-7 rounded-2xl border border-white/10 ${t.cardBorderHover} ${t.cardShadowHover} bg-zinc-950/85 backdrop-blur-xl transition-all duration-400 flex-1 overflow-hidden hover:-translate-y-1 ${
                                        isClickable ? 'cursor-pointer' : 'cursor-default'
                                    }`}
                                >
                                    {/* Dynamic Glowing Mesh Gradient Background */}
                                    <div className={`absolute inset-0 bg-gradient-to-br ${t.meshBg} opacity-60 group-hover:opacity-90 transition-opacity duration-500 pointer-events-none`} />

                                    {/* Ambient Glowing Halo in Top-Right Corner */}
                                    <div className={`absolute -top-12 -right-12 w-48 h-48 ${t.glowBlob} blur-3xl rounded-full pointer-events-none transition-all duration-500 group-hover:scale-125`} />

                                    {/* Sci-Fi Watermark Icon in Background */}
                                    <div className="absolute right-3 bottom-2 text-white/5 group-hover:text-white/10 transition-colors duration-500 pointer-events-none transform -rotate-12 group-hover:scale-110">
                                        <Icon size={120} strokeWidth={1} />
                                    </div>

                                    {/* Tech Grid Lines Overlay */}
                                    <div
                                        className="absolute inset-0 opacity-[0.06] pointer-events-none"
                                        style={{
                                            backgroundImage: `radial-gradient(circle, rgba(255,255,255,0.4) 1px, transparent 1px)`,
                                            backgroundSize: '16px 16px',
                                        }}
                                    />

                                    {/* Cybernetic Corner Brackets */}
                                    <div className={`absolute top-0 left-0 w-3 h-3 border-t-2 border-l-2 border-white/15 ${t.cornerColor} transition-colors duration-300`} />
                                    <div className={`absolute top-0 right-0 w-3 h-3 border-t-2 border-r-2 border-white/15 ${t.cornerColor} transition-colors duration-300`} />
                                    <div className={`absolute bottom-0 left-0 w-3 h-3 border-b-2 border-l-2 border-white/15 ${t.cornerColor} transition-colors duration-300`} />
                                    <div className={`absolute bottom-0 right-0 w-3 h-3 border-b-2 border-r-2 border-white/15 ${t.cornerColor} transition-colors duration-300`} />

                                    {/* Animated Bottom Neon Glow Bar */}
                                    <div className={`absolute bottom-0 left-0 h-[2px] ${t.barBg} transition-all duration-500 w-0 group-hover:w-full`} />

                                    {/* Dynamic Colored Left Accent Strip */}
                                    <div
                                        className="absolute left-0 top-0 bottom-0 w-1.5 transition-all duration-300 rounded-l-2xl"
                                        style={{ backgroundColor: post.accentColor }}
                                    />

                                    <div className="relative z-10">
                                        {/* Meta Header */}
                                        <div className="flex items-center justify-between mb-3.5">
                                            <div className="flex items-center gap-2">
                                                {/* Pulsing LED status dot */}
                                                <div className={`w-2 h-2 rounded-full ${t.ledGlow}`} />

                                                <span
                                                    className={`text-[10px] font-bold tracking-wider uppercase px-2.5 py-0.5 rounded border ${t.categoryBadge}`}
                                                >
                                                    {post.category}
                                                </span>
                                            </div>

                                            <div className="flex items-center gap-2.5 text-xs text-gray-400 font-mono">
                                                <span>{post.date}</span>
                                                <span className="text-gray-600">·</span>
                                                <span>{post.readTime}</span>
                                            </div>
                                        </div>

                                        {/* Title with theme hover glow */}
                                        <h4 className={`text-lg md:text-xl font-bold text-white ${t.titleHover} transition-colors mb-2.5 tracking-tight flex items-center gap-2`}>
                                            <span>{post.title}</span>
                                        </h4>

                                        {/* Subtitle / Excerpt */}
                                        <p className="text-sm text-gray-300/80 font-sans leading-relaxed line-clamp-2 mb-4 group-hover:text-gray-200 transition-colors">
                                            {post.subtitle}
                                        </p>
                                    </div>

                                    {/* Tech Tags & Status Footer */}
                                    <div className="relative z-10 flex items-center justify-between pt-3.5 border-t border-white/10 mt-auto">
                                        <div className="flex flex-wrap gap-1.5">
                                            {post.tags.slice(0, 4).map((tag, i) => (
                                                <span
                                                    key={i}
                                                    className={`text-[11px] px-2.5 py-0.5 rounded bg-white/[0.04] border border-white/10 text-gray-400 font-mono ${t.tagHover} transition-all`}
                                                >
                                                    {tag}
                                                </span>
                                            ))}
                                        </div>

                                        {isClickable ? (
                                            <div className="p-1.5 rounded-full border border-white/10 bg-white/5 text-gray-400 group-hover:text-white group-hover:border-white/30 transition-all">
                                                <ArrowUpRight size={14} />
                                            </div>
                                        ) : (
                                            <span className="text-[10px] text-gray-400 border border-white/10 px-2.5 py-0.5 rounded-full font-mono tracking-widest uppercase bg-white/[0.03]">
                                                UPCOMING
                                            </span>
                                        )}
                                    </div>
                                </div>
                            );
                        })}
                    </div>

                </div>

                {/* ── Footer CTA Button ──────────────────────────────── */}
                <div className="text-center relative z-20">
                    <button
                        onClick={() => navigate('/blogs')}
                        className="inline-flex items-center gap-3 px-8 py-3.5 rounded-xl border border-white/10 bg-zinc-900/80 hover:bg-orange-500/10 hover:border-orange-500/50 text-gray-200 hover:text-orange-300 transition-all duration-300 tracking-[0.15em] text-xs font-bold uppercase shadow-lg backdrop-blur-sm group"
                    >
                        <BookOpen size={16} className="transition-transform duration-300 group-hover:scale-110" />
                        <span>Explore All Blogs</span>
                        <ArrowUpRight size={15} className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </button>
                </div>

            </div>
        </div>
    );
};

export default BlogsSection;
