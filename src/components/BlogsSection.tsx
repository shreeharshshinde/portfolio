import React, { useState, useEffect, useRef, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import {
    Radio,
    ArrowUpRight,
    FolderOpen,
    Terminal,
    BookOpen,
    Clock,
    Lock,
    Play,
    Pause,
    ChevronLeft,
    ChevronRight,
    SlidersHorizontal,
    RotateCcw
} from 'lucide-react';
import { blogPosts, type BlogPost } from '../data/blogs';

export const BlogsSection: React.FC = () => {
    const navigate = useNavigate();

    // ── Orbital Carousel State & Refs ──────────────────────────────
    const [speed, setSpeed] = useState<number>(1.2);
    const [isPaused, setIsPaused] = useState<boolean>(false);
    const [activeIndex, setActiveIndex] = useState<number>(0);
    const [radius, setRadius] = useState<number>(440);
    const [hoveredCardIndex, setHoveredCardIndex] = useState<number | null>(null);

    const ringRef = useRef<HTMLDivElement | null>(null);
    const cardRefs = useRef<(HTMLDivElement | null)[]>([]);

    const angleRef = useRef<number>(0);
    const targetAngleRef = useRef<number>(0);
    const isSnappingRef = useRef<boolean>(false);
    const isDraggingRef = useRef<boolean>(false);
    const dragStartXRef = useRef<number>(0);
    const dragStartAngleRef = useRef<number>(0);
    const hasDraggedRef = useRef<boolean>(false);
    const speedRef = useRef<number>(speed);
    const isPausedRef = useRef<boolean>(isPaused);
    const activeIndexRef = useRef<number>(0);

    // Keep refs in sync with state
    useEffect(() => {
        speedRef.current = speed;
    }, [speed]);

    useEffect(() => {
        isPausedRef.current = isPaused;
    }, [isPaused]);

    // ── Responsive Radius ──────────────────────────────────────────
    useEffect(() => {
        const updateRadius = () => {
            const width = window.innerWidth;
            if (width < 640) {
                setRadius(260);
            } else if (width < 1024) {
                setRadius(370);
            } else {
                setRadius(450);
            }
        };
        updateRadius();
        window.addEventListener('resize', updateRadius);
        return () => window.removeEventListener('resize', updateRadius);
    }, []);

    // ── Card Angle & 3D Update Math ────────────────────────────────
    const updateCardsVisual = useCallback((currentAngle: number) => {
        const total = blogPosts.length;
        const angleStep = 360 / total;

        blogPosts.forEach((_, i) => {
            const cardEl = cardRefs.current[i];
            if (!cardEl) return;

            // Normalized angle relative to viewport front (0 deg)
            const effAngle = ((currentAngle + i * angleStep) % 360 + 360) % 360;
            const diffFromFront = effAngle > 180 ? 360 - effAngle : effAngle;

            // Visual depth styling
            if (diffFromFront <= 65) {
                cardEl.style.opacity = '1';
                cardEl.style.filter = 'blur(0px)';
                cardEl.style.pointerEvents = 'auto';
            } else if (diffFromFront <= 110) {
                const factor = (diffFromFront - 65) / 45;
                cardEl.style.opacity = String(Math.max(0.45, 1 - factor * 0.45));
                cardEl.style.filter = `blur(${factor * 1.5}px)`;
                cardEl.style.pointerEvents = 'auto';
            } else {
                const factor = (diffFromFront - 110) / 70;
                cardEl.style.opacity = String(Math.max(0.18, 0.45 - factor * 0.27));
                cardEl.style.filter = `blur(${1.5 + factor * 2}px)`;
                cardEl.style.pointerEvents = 'none';
            }

            cardEl.style.zIndex = String(Math.round(200 - diffFromFront));
        });

        // Compute current front-most post
        const frontIndex = Math.round(((-currentAngle % 360 + 360) % 360) / (360 / total)) % total;
        if (frontIndex !== activeIndexRef.current) {
            activeIndexRef.current = frontIndex;
            setActiveIndex(frontIndex);
        }
    }, []);

    // ── 60/120 FPS Orbital Animation Loop ──────────────────────────
    useEffect(() => {
        let animationFrameId: number;
        let lastTimestamp = performance.now();

        const animate = (now: number) => {
            const dt = Math.min((now - lastTimestamp) / 1000, 0.1);
            lastTimestamp = now;

            if (isSnappingRef.current) {
                // Smooth spring toward target angle
                const diff = targetAngleRef.current - angleRef.current;
                angleRef.current += diff * Math.min(1, 8 * dt);

                if (Math.abs(diff) < 0.15) {
                    angleRef.current = targetAngleRef.current;
                    isSnappingRef.current = false;
                }
            } else if (!isPausedRef.current && !isDraggingRef.current && hoveredCardIndex === null) {
                // Continuous smooth orbit (speed multiplier scales angular velocity)
                const degreesPerSec = speedRef.current * 14;
                angleRef.current -= degreesPerSec * dt;
            }

            if (ringRef.current) {
                ringRef.current.style.transform = `rotateY(${angleRef.current}deg)`;
            }

            updateCardsVisual(angleRef.current);
            animationFrameId = requestAnimationFrame(animate);
        };

        animationFrameId = requestAnimationFrame(animate);
        return () => cancelAnimationFrame(animationFrameId);
    }, [updateCardsVisual, hoveredCardIndex]);

    // ── Interactive Navigation Functions ───────────────────────────
    const snapToPost = (index: number) => {
        const total = blogPosts.length;
        const angleStep = 360 / total;
        const current = angleRef.current;
        const target = -index * angleStep;

        // Choose shortest rotation path
        const currentNorm = ((current % 360) + 360) % 360;
        const targetNorm = ((target % 360) + 360) % 360;
        let diff = targetNorm - currentNorm;
        if (diff > 180) diff -= 360;
        if (diff < -180) diff += 360;

        targetAngleRef.current = current + diff;
        isSnappingRef.current = true;
    };

    const handlePrev = () => {
        const total = blogPosts.length;
        const nextIdx = (activeIndexRef.current - 1 + total) % total;
        snapToPost(nextIdx);
    };

    const handleNext = () => {
        const total = blogPosts.length;
        const nextIdx = (activeIndexRef.current + 1) % total;
        snapToPost(nextIdx);
    };

    const handleResetSpeed = () => {
        setSpeed(1.2);
        setIsPaused(false);
    };

    // ── Mouse & Touch Drag Scrubbing ───────────────────────────────
    const handleDragStart = (clientX: number) => {
        isDraggingRef.current = true;
        hasDraggedRef.current = false;
        dragStartXRef.current = clientX;
        dragStartAngleRef.current = angleRef.current;
        isSnappingRef.current = false;
    };

    const handleDragMove = (clientX: number) => {
        if (!isDraggingRef.current) return;
        const deltaX = clientX - dragStartXRef.current;
        if (Math.abs(deltaX) > 4) {
            hasDraggedRef.current = true;
        }
        // Sensitivity: 0.35 deg per pixel
        angleRef.current = dragStartAngleRef.current + deltaX * 0.35;
        if (ringRef.current) {
            ringRef.current.style.transform = `rotateY(${angleRef.current}deg)`;
        }
        updateCardsVisual(angleRef.current);
    };

    const handleDragEnd = () => {
        if (!isDraggingRef.current) return;
        isDraggingRef.current = false;
    };

    const handleCardClick = (post: BlogPost, index: number) => {
        if (hasDraggedRef.current) return;

        // If card is not in the front, first snap it forward
        if (index !== activeIndexRef.current) {
            snapToPost(index);
            return;
        }

        // Card is in front: trigger action
        if (!post.published) return;
        if (post.externalUrl) {
            window.open(post.externalUrl, '_blank', 'noopener,noreferrer');
        } else {
            navigate(`/blogs/${post.slug}`);
        }
    };

    const totalPosts = blogPosts.length;
    const angleStep = 360 / totalPosts;

    return (
        <div className="relative min-h-screen bg-black text-orange-50 font-mono py-20 overflow-hidden select-none">
            {/* Background Grid */}
            <div
                className="absolute inset-0 opacity-10 pointer-events-none"
                style={{
                    backgroundImage: `linear-gradient(rgba(249, 115, 22, 0.15) 1px, transparent 1px), linear-gradient(90deg, rgba(249, 115, 22, 0.15) 1px, transparent 1px)`,
                    backgroundSize: '40px 40px',
                }}
            />

            {/* Ambient Radial Backdrop Glow */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[600px] bg-orange-600/10 blur-[160px] pointer-events-none rounded-full" />

            <div className="relative z-10 container mx-auto px-4 max-w-7xl">

                {/* ── Section Header ── */}
                <div className="flex flex-col items-center mb-10 relative text-center">
                    <div className="flex items-center gap-2 px-3.5 py-1 rounded-full bg-orange-500/10 border border-orange-500/25 text-orange-400 mb-3 shadow-[0_0_15px_rgba(249,115,22,0.15)]">
                        <Radio size={13} className="animate-pulse" />
                        <span className="tracking-[0.3em] text-[10px] md:text-[11px] font-semibold">
                            TRANSMISSION ARCHIVES // ORBITAL ARRAY
                        </span>
                    </div>

                    <h2 className="text-3xl md:text-5xl lg:text-6xl font-extrabold text-white tracking-tighter mb-3 uppercase bg-clip-text text-transparent bg-gradient-to-r from-white via-gray-100 to-gray-400">
                        Mission Dispatches
                    </h2>

                    <p className="text-gray-400 text-xs md:text-sm max-w-xl text-center font-sans mb-5 leading-relaxed px-4">
                        Revolving 3D transmission ring. Drag to rotate, adjust orbital velocity, or select a dispatch to read.
                    </p>

                    <div className="w-full max-w-md h-px bg-gradient-to-r from-transparent via-orange-500/50 to-transparent" />
                </div>

                {/* ── 3D Orbital Revolving Stage ── */}
                <div
                    className="relative w-full h-[520px] md:h-[560px] lg:h-[580px] flex items-center justify-center cursor-grab active:cursor-grabbing overflow-visible my-4"
                    style={{ perspective: '1200px' }}
                    onMouseDown={(e) => handleDragStart(e.clientX)}
                    onMouseMove={(e) => handleDragMove(e.clientX)}
                    onMouseUp={handleDragEnd}
                    onMouseLeave={handleDragEnd}
                    onTouchStart={(e) => handleDragStart(e.touches[0].clientX)}
                    onTouchMove={(e) => handleDragMove(e.touches[0].clientX)}
                    onTouchEnd={handleDragEnd}
                >
                    {/* Sci-Fi Floor Rings (Astrolabe / Orbit Radar) */}
                    <div
                        className="absolute w-[680px] h-[680px] md:w-[820px] md:h-[820px] rounded-full border border-orange-500/15 pointer-events-none"
                        style={{
                            transform: 'translate(-50%, -50%) rotateX(75deg) translateZ(-160px)',
                            top: '50%',
                            left: '50%',
                        }}
                    >
                        {/* Concentric Sub-Rings */}
                        <div className="absolute inset-8 rounded-full border border-dashed border-orange-500/20 animate-spin [animation-duration:90s]" />
                        <div className="absolute inset-24 rounded-full border border-white/10" />
                        <div className="absolute inset-40 rounded-full border border-orange-500/10" />
                        <div className="absolute top-1/2 left-0 right-0 h-px bg-gradient-to-r from-transparent via-orange-500/30 to-transparent" />
                        <div className="absolute left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-orange-500/30 to-transparent" />
                    </div>

                    {/* Revolving Cylinder Ring */}
                    <div
                        ref={ringRef}
                        className="relative w-full h-full flex items-center justify-center pointer-events-none"
                        style={{
                            transformStyle: 'preserve-3d',
                        }}
                    >
                        {blogPosts.map((post, index) => {
                            const Icon = post.icon;
                            const t = post.theme;
                            const isCurrentFront = activeIndex === index;
                            const isHovered = hoveredCardIndex === index;
                            const cardAngle = index * angleStep;

                            return (
                                <div
                                    key={post.slug}
                                    ref={(el) => { cardRefs.current[index] = el; }}
                                    onClick={() => handleCardClick(post, index)}
                                    onMouseEnter={() => setHoveredCardIndex(index)}
                                    onMouseLeave={() => setHoveredCardIndex(null)}
                                    style={{
                                        position: 'absolute',
                                        width: 'min(350px, 84vw)',
                                        transform: `rotateY(${cardAngle}deg) translateZ(${radius}px)`,
                                        transformStyle: 'preserve-3d',
                                    }}
                                    className={`group flex flex-col relative bg-zinc-950/90 backdrop-blur-md border rounded-xl overflow-hidden transition-[box-shadow,border-color] duration-300 cursor-pointer ${
                                        isCurrentFront
                                            ? `${t.cardBorderHover} ${t.cardShadowHover} shadow-2xl`
                                            : 'border-white/15 hover:border-white/30'
                                    }`}
                                >
                                    {/* Dynamic Mesh on Hover */}
                                    <div
                                        className={`absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none bg-gradient-to-b ${t.meshBg}`}
                                    />

                                    {/* Ambient Glow Blob */}
                                    <div
                                        className={`absolute -top-14 -right-14 w-36 h-36 ${t.glowBlob} blur-3xl rounded-full pointer-events-none transition-all duration-500 opacity-30 group-hover:opacity-75`}
                                    />

                                    {/* Cybernetic Corner Brackets */}
                                    <div className={`absolute top-0 left-0 w-3.5 h-3.5 border-t-2 border-l-2 transition-colors duration-300 z-20 ${isHovered || isCurrentFront ? t.cornerColor.replace('group-hover:', '') : 'border-white/20'}`} />
                                    <div className={`absolute top-0 right-0 w-3.5 h-3.5 border-t-2 border-r-2 transition-colors duration-300 z-20 ${isHovered || isCurrentFront ? t.cornerColor.replace('group-hover:', '') : 'border-white/20'}`} />
                                    <div className={`absolute bottom-0 left-0 w-3.5 h-3.5 border-b-2 border-l-2 transition-colors duration-300 z-20 ${isHovered || isCurrentFront ? t.cornerColor.replace('group-hover:', '') : 'border-white/20'}`} />
                                    <div className={`absolute bottom-0 right-0 w-3.5 h-3.5 border-b-2 border-r-2 transition-colors duration-300 z-20 ${isHovered || isCurrentFront ? t.cornerColor.replace('group-hover:', '') : 'border-white/20'}`} />

                                    {/* Scanline Overlay */}
                                    <div className="absolute inset-0 bg-[linear-gradient(transparent_50%,rgba(0,0,0,0.5)_50%)] bg-[length:100%_4px] pointer-events-none opacity-15 z-10" />

                                    {/* ── Top HUD Header Bar ── */}
                                    <div className="bg-white/[0.04] border-b border-white/10 px-4 py-3 flex justify-between items-center relative z-10">
                                        <div className="flex items-center gap-2.5 min-w-0">
                                            <div
                                                className={`p-1.5 rounded-lg border transition-all duration-300 shrink-0 ${
                                                    isHovered || isCurrentFront
                                                        ? 'bg-white/10 border-white/30 text-white'
                                                        : 'bg-white/5 border-white/10 text-gray-400'
                                                }`}
                                            >
                                                <Icon size={16} />
                                            </div>
                                            <div className="flex flex-col min-w-0">
                                                <div className="flex items-center gap-1.5 font-mono text-[9px] font-bold tracking-wider text-gray-300 uppercase truncate">
                                                    <span>DISPATCH #{String(post.postNumber).padStart(2, '0')}</span>
                                                    <span className="text-gray-600">·</span>
                                                    <span className="text-gray-400 font-normal">{post.date}</span>
                                                </div>
                                                <div className="flex items-center gap-1 text-[9px] text-gray-500 font-mono tracking-wider">
                                                    <Clock size={10} className="text-gray-500 shrink-0" />
                                                    <span>{post.readTime}</span>
                                                </div>
                                            </div>
                                        </div>

                                        {/* Badges & Status */}
                                        <div className="flex items-center gap-1.5 shrink-0 ml-2">
                                            {post.claps ? (
                                                <span className="flex items-center gap-1 font-mono text-[9px] font-bold px-2 py-0.5 rounded-full bg-amber-500/15 border border-amber-500/30 text-amber-300">
                                                    <span>👏</span>
                                                    <span>{post.claps}</span>
                                                </span>
                                            ) : null}

                                            {post.published ? (
                                                <span
                                                    className={`flex items-center gap-1 font-mono text-[8px] font-bold tracking-wider uppercase px-2 py-0.5 rounded-full border ${
                                                        post.source === 'Medium'
                                                            ? 'bg-emerald-500/15 border-emerald-500/40 text-emerald-400'
                                                            : 'bg-orange-500/15 border-orange-500/40 text-orange-300'
                                                    }`}
                                                >
                                                    <span
                                                        className={`w-1 h-1 rounded-full ${
                                                            post.source === 'Medium' ? 'bg-emerald-400' : 'bg-orange-400'
                                                        } animate-pulse`}
                                                    />
                                                    {post.source === 'Medium' ? 'MEDIUM' : 'DEEP DIVE'}
                                                </span>
                                            ) : (
                                                <span className="flex items-center gap-1 font-mono text-[8px] font-bold tracking-wider uppercase px-2 py-0.5 rounded-full bg-white/5 border border-white/15 text-gray-400">
                                                    <Lock size={9} />
                                                    QUEUED
                                                </span>
                                            )}

                                            <div className="w-1.5 h-1.5 rounded-full bg-orange-500/80 ml-0.5" />
                                        </div>

                                        {/* Animated neon bottom bar on hover */}
                                        <div className={`absolute bottom-0 left-0 h-[2px] ${t.barBg} transition-all duration-500 ${isHovered || isCurrentFront ? 'w-full' : 'w-0'}`} />
                                    </div>

                                    {/* ── Main Content Body ── */}
                                    <div className="p-5 relative z-10 flex flex-col flex-1">
                                        <div className="mb-3">
                                            <span
                                                className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 text-[9px] font-bold tracking-wider rounded-full border transition-all duration-300 ${
                                                    isHovered || isCurrentFront
                                                        ? t.categoryBadge
                                                        : 'border-white/10 text-gray-400 bg-white/5'
                                                }`}
                                            >
                                                <span className={`w-1 h-1 rounded-full ${isHovered || isCurrentFront ? t.barBg : 'bg-gray-500'}`} />
                                                {post.category.toUpperCase()}
                                            </span>

                                            <h3 className={`text-base md:text-lg font-bold text-white mt-2.5 mb-1.5 tracking-tight line-clamp-2 leading-snug transition-colors duration-300 ${t.titleHover}`}>
                                                {post.title}
                                            </h3>
                                        </div>

                                        <p className="text-gray-400 text-xs leading-relaxed mb-4 border-l-2 pl-3 transition-all duration-300 border-white/10 group-hover:border-white/30 group-hover:text-gray-300 font-sans line-clamp-3">
                                            {post.subtitle}
                                        </p>

                                        {/* Research Modules */}
                                        <div className="mb-4 mt-auto">
                                            <div className="text-[9px] text-gray-500 tracking-widest mb-1.5 uppercase flex items-center gap-1 font-bold font-mono">
                                                <FolderOpen size={10} className="text-gray-400" />
                                                <span>RESEARCH MODULES</span>
                                            </div>
                                            <div className="flex flex-wrap gap-1.5">
                                                {post.tags.slice(0, 3).map((tech, i) => (
                                                    <span
                                                        key={i}
                                                        className={`text-[10px] px-2 py-0.5 rounded font-medium border transition-all duration-300 ${
                                                            isHovered || isCurrentFront
                                                                ? t.tagHover
                                                                : 'bg-white/[0.04] border-white/10 text-gray-400'
                                                        }`}
                                                    >
                                                        {tech}
                                                    </span>
                                                ))}
                                            </div>
                                        </div>

                                        {/* Card Footer Connection & CTA */}
                                        <div className="pt-3.5 border-t border-white/10 flex justify-between items-center">
                                            <div className="flex items-center gap-1.5 text-[9px] text-gray-500 tracking-wider font-mono">
                                                <Terminal size={11} className="text-gray-400 shrink-0" />
                                                <span className="truncate max-w-[120px]">
                                                    {post.source === 'Medium' ? 'MEDIUM POST' : 'INTERACTIVE'}
                                                </span>
                                            </div>

                                            {post.published ? (
                                                post.externalUrl ? (
                                                    <a
                                                        href={post.externalUrl}
                                                        target="_blank"
                                                        rel="noopener noreferrer"
                                                        onClick={(e) => e.stopPropagation()}
                                                        className="group/btn flex items-center gap-1 px-3 py-1 rounded text-[11px] font-bold tracking-wider border border-orange-500/40 bg-orange-500/10 text-orange-300 hover:bg-orange-500/25 hover:border-orange-400 hover:text-white transition-all duration-300"
                                                    >
                                                        <span>READ ON MEDIUM</span>
                                                        <ArrowUpRight size={12} className="transition-transform duration-300 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
                                                    </a>
                                                ) : (
                                                    <button
                                                        onClick={(e) => {
                                                            e.stopPropagation();
                                                            navigate(`/blogs/${post.slug}`);
                                                        }}
                                                        className="group/btn flex items-center gap-1 px-3 py-1 rounded text-[11px] font-bold tracking-wider border border-orange-500/40 bg-orange-500/10 text-orange-300 hover:bg-orange-500/25 hover:border-orange-400 hover:text-white transition-all duration-300"
                                                    >
                                                        <span>READ DEEP DIVE</span>
                                                        <ArrowUpRight size={12} className="transition-transform duration-300 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
                                                    </button>
                                                )
                                            ) : (
                                                <span className="font-mono text-[9px] text-gray-500 uppercase tracking-wider border border-white/10 px-2 py-0.5 rounded bg-white/[0.03]">
                                                    STANDBY
                                                </span>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>

                {/* ── HUD Orbital Velocity & Slider Controller ── */}
                <div className="mt-6 max-w-2xl mx-auto px-4">
                    <div className="bg-zinc-950/80 backdrop-blur-md border border-white/10 rounded-2xl p-4 md:p-5 shadow-xl relative overflow-hidden">
                        {/* Corner Accents */}
                        <div className="absolute top-0 left-0 w-2.5 h-2.5 border-t border-l border-orange-500/50" />
                        <div className="absolute top-0 right-0 w-2.5 h-2.5 border-t border-r border-orange-500/50" />
                        <div className="absolute bottom-0 left-0 w-2.5 h-2.5 border-b border-l border-orange-500/50" />
                        <div className="absolute bottom-0 right-0 w-2.5 h-2.5 border-b border-r border-orange-500/50" />

                        <div className="flex flex-col gap-4">

                            {/* Top row: Velocity Display & Controls */}
                            <div className="flex items-center justify-between gap-3">
                                <div className="flex items-center gap-2">
                                    <div className="p-1.5 rounded-lg bg-orange-500/10 border border-orange-500/30 text-orange-400">
                                        <SlidersHorizontal size={14} />
                                    </div>
                                    <div className="flex flex-col">
                                        <span className="text-[10px] uppercase font-mono tracking-widest text-gray-400">
                                            ORBITAL VELOCITY
                                        </span>
                                        <span className="text-xs font-bold text-orange-300 font-mono tracking-wider">
                                            {isPaused ? 'PAUSED' : `${speed.toFixed(1)}x SPEED`}
                                        </span>
                                    </div>
                                </div>

                                {/* Step & Play / Pause Controls */}
                                <div className="flex items-center gap-2">
                                    <button
                                        onClick={handlePrev}
                                        title="Previous Dispatch"
                                        className="p-2 rounded-lg border border-white/10 bg-white/5 hover:bg-orange-500/10 hover:border-orange-500/40 text-gray-300 hover:text-orange-300 transition-all active:scale-95"
                                    >
                                        <ChevronLeft size={15} />
                                    </button>

                                    <button
                                        onClick={() => setIsPaused((prev) => !prev)}
                                        title={isPaused ? 'Resume Orbit' : 'Pause Orbit'}
                                        className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs font-bold font-mono tracking-wider transition-all active:scale-95 ${
                                            isPaused
                                                ? 'bg-orange-500/20 border-orange-500/50 text-orange-300'
                                                : 'bg-white/5 border-white/10 text-gray-300 hover:border-white/30'
                                        }`}
                                    >
                                        {isPaused ? <Play size={13} /> : <Pause size={13} />}
                                        <span className="hidden sm:inline">{isPaused ? 'RESUME' : 'PAUSE'}</span>
                                    </button>

                                    <button
                                        onClick={handleNext}
                                        title="Next Dispatch"
                                        className="p-2 rounded-lg border border-white/10 bg-white/5 hover:bg-orange-500/10 hover:border-orange-500/40 text-gray-300 hover:text-orange-300 transition-all active:scale-95"
                                    >
                                        <ChevronRight size={15} />
                                    </button>

                                    <button
                                        onClick={handleResetSpeed}
                                        title="Reset Speed to 1.2x"
                                        className="p-2 rounded-lg border border-white/10 bg-white/5 hover:bg-white/10 text-gray-400 hover:text-gray-200 transition-all"
                                    >
                                        <RotateCcw size={14} />
                                    </button>
                                </div>
                            </div>

                            {/* Velocity Range Slider */}
                            <div className="flex items-center gap-3">
                                <span className="text-[10px] font-mono text-gray-500 shrink-0">0.2x</span>
                                <div className="relative flex-1 flex items-center">
                                    <input
                                        type="range"
                                        min="0.2"
                                        max="4.0"
                                        step="0.1"
                                        value={speed}
                                        onChange={(e) => {
                                            setSpeed(parseFloat(e.target.value));
                                            if (isPaused) setIsPaused(false);
                                        }}
                                        className="w-full h-1.5 bg-zinc-800 rounded-lg appearance-none cursor-pointer accent-orange-500 focus:outline-none"
                                    />
                                </div>
                                <span className="text-[10px] font-mono text-orange-400 shrink-0 font-bold">4.0x</span>
                            </div>

                            {/* Preset Velocity Pills & Active Post Indicator */}
                            <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-white/5">
                                {/* Speed Presets */}
                                <div className="flex items-center gap-1.5 text-[10px] font-mono">
                                    <span className="text-gray-500 mr-1 hidden sm:inline">PRESETS:</span>
                                    {[0.5, 1.2, 2.5, 4.0].map((preset) => (
                                        <button
                                            key={preset}
                                            onClick={() => {
                                                setSpeed(preset);
                                                setIsPaused(false);
                                            }}
                                            className={`px-2 py-0.5 rounded border text-[10px] tracking-wider transition-all ${
                                                Math.abs(speed - preset) < 0.05 && !isPaused
                                                    ? 'bg-orange-500/20 border-orange-500/50 text-orange-300 font-bold'
                                                    : 'bg-white/[0.03] border-white/10 text-gray-400 hover:text-gray-200'
                                            }`}
                                        >
                                            {preset.toFixed(1)}x
                                        </button>
                                    ))}
                                </div>

                                {/* Active Dispatch Selectors */}
                                <div className="flex items-center gap-1.5">
                                    {blogPosts.map((_, i) => (
                                        <button
                                            key={i}
                                            onClick={() => snapToPost(i)}
                                            title={`Focus Dispatch #${i + 1}`}
                                            className={`h-2 rounded-full transition-all duration-300 ${
                                                activeIndex === i
                                                    ? 'w-6 bg-orange-400 shadow-[0_0_8px_rgba(249,115,22,0.8)]'
                                                    : 'w-2 bg-white/20 hover:bg-white/40'
                                            }`}
                                        />
                                    ))}
                                </div>
                            </div>

                        </div>
                    </div>
                </div>

                {/* ── Footer Link: Explore All Field Logs ── */}
                <div className="text-center mt-14">
                    <button
                        onClick={() => navigate('/blogs')}
                        className="inline-flex items-center gap-3 px-8 py-3.5 rounded-xl border border-white/10 bg-black/50 hover:bg-orange-500/10 hover:border-orange-500/50 text-gray-300 hover:text-orange-400 transition-all duration-300 tracking-[0.2em] text-xs font-bold uppercase group shadow-lg backdrop-blur-sm"
                    >
                        <span className="group-hover:mr-1 transition-all">Explore All Field Logs</span>
                        <BookOpen size={15} className="transition-transform duration-300 group-hover:scale-110" />
                    </button>
                </div>

            </div>
        </div>
    );
};

export default BlogsSection;
