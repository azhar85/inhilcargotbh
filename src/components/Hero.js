'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

const PORTFOLIO_IMAGES = [
    '/photo_2_2025-12-13_03-11-10.jpg',
    '/photo_6_2025-12-13_03-11-10.jpg',
    '/photo_8_2025-12-13_03-11-10.jpg',
    '/photo_3_2025-12-13_03-11-10.jpg',
    '/photo_4_2025-12-13_03-11-10.jpg',
    '/photo_5_2025-12-13_03-11-10.jpg',
    '/photo_7_2025-12-13_03-11-10.jpg'
];

export default function Hero() {
    const scrollRef = useRef(null);
    const [activeIndex, setActiveIndex] = useState(0);
    const [isPaused, setIsPaused] = useState(false);

    // Auto-scroll logic
    useEffect(() => {
        if (isPaused) return;

        const interval = setInterval(() => {
            if (scrollRef.current) {
                const { scrollLeft, clientWidth, scrollWidth } = scrollRef.current;
                const isEnd = Math.abs((scrollWidth - clientWidth) - scrollLeft) < 10;

                const nextScroll = isEnd ? 0 : scrollLeft + clientWidth;

                scrollRef.current.scrollTo({
                    left: nextScroll,
                    behavior: 'smooth'
                });
            }
        }, 3000);

        return () => clearInterval(interval);
    }, [isPaused]);

    // Update active dot on scroll
    const handleScroll = () => {
        if (scrollRef.current) {
            const index = Math.round(scrollRef.current.scrollLeft / scrollRef.current.clientWidth);
            setActiveIndex(index);
        }
    };

    const scrollToIndex = (index) => {
        if (scrollRef.current) {
            scrollRef.current.scrollTo({
                left: index * scrollRef.current.clientWidth,
                behavior: 'smooth'
            });
        }
    };

    return (
        <section className="hero-section" style={{
            position: 'relative',
            minHeight: '100vh',
            display: 'flex',
            alignItems: 'center',
            paddingTop: '80px',
            overflow: 'hidden', // Warning: this might clip depending on layout
            background: 'radial-gradient(circle at 70% 30%, #1e3a8a 0%, #0a192f 60%)'
        }}>
            {/* Background/Overlay elements */}
            <div style={{
                position: 'absolute',
                top: 0,
                left: 0,
                right: 0,
                bottom: 0,
                background: 'url("https://www.transparenttextures.com/patterns/cubes.png")',
                opacity: 0.1,
                pointerEvents: 'none'
            }}></div>

            <div className="container" style={{ position: 'relative', zIndex: 1, display: 'grid', gridTemplateColumns: 'minmax(0, 1fr) minmax(0, 1fr)', gap: '4rem', alignItems: 'center' }}>

                {/* Text Content */}
                <div style={{ maxWidth: '600px' }}>
                    <div style={{
                        display: 'inline-block',
                        padding: '8px 16px',
                        background: 'rgba(251, 191, 36, 0.1)',
                        border: '1px solid rgba(251, 191, 36, 0.3)',
                        borderRadius: '50px',
                        color: 'var(--accent)',
                        fontSize: '0.9rem',
                        marginBottom: '24px',
                        fontWeight: 600
                    }}>
                        #1 Nomor Satu di Tembilahan
                    </div>
                    <h1>Solusi Angkutan & Pindahan <span className="text-accent">Tembilahan</span></h1>
                    <p style={{ fontSize: '1.2rem', marginBottom: '32px' }}>
                        Inhilcargo memberikan layanan logistik terbaik dengan jaminan keamanan, ketepatan waktu, dan armada terlengkap untuk kebutuhan Anda.
                    </p>

                    <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
                        <Link href="/order" className="btn btn-solid">
                            Pesan Sekarang
                        </Link>
                        <Link href="https://wa.me/6285187715318" className="btn btn-primary" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                            Konsultasi Gratis <ArrowRight size={18} />
                        </Link>
                    </div>
                </div>

                {/* Carousel Container */}
                <div className="hero-visual" style={{
                    display: 'flex',
                    justifyContent: 'center',
                    position: 'relative',
                    padding: '20px' // Add padding so dots aren't clipped
                }}
                    onMouseEnter={() => setIsPaused(true)}
                    onMouseLeave={() => setIsPaused(false)}
                    onTouchStart={() => setIsPaused(true)}
                    onTouchEnd={() => setIsPaused(false)}
                >
                    <div className="carousel-wrapper">

                        {/* Blob Background */}
                        <div className="carousel-blob"></div>

                        {/* Scroll Container */}
                        <div
                            ref={scrollRef}
                            className="carousel-track"
                            onScroll={handleScroll}
                        >
                            {PORTFOLIO_IMAGES.map((src, index) => (
                                <div key={index} className="carousel-slide">
                                    <img
                                        src={src}
                                        alt={`Portfolio ${index + 1}`}
                                    />
                                </div>
                            ))}
                        </div>

                        {/* Navigation Dots */}
                        <div className="carousel-dots">
                            {PORTFOLIO_IMAGES.map((_, index) => (
                                <button
                                    key={index}
                                    onClick={() => scrollToIndex(index)}
                                    className={`dot ${activeIndex === index ? 'active' : ''}`}
                                />
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            <style jsx>{`
                @media (max-width: 900px) {
                    /* Override inline style for overflow on mobile if needed, though !important on class usually wins over inline? No, inline wins unless !important is in stylesheet */
                }
                .carousel-wrapper {
                    position: relative;
                    width: 100%;
                    max-width: 500px;
                    aspect-ratio: 1/1;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    background: rgba(255, 255, 255, 0.05); /* Glassy background */
                    backdrop-filter: blur(10px);
                    border: 1px solid rgba(255, 255, 255, 0.1);
                    border-radius: 40px; /* Softer, less boxy */
                    box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.5); /* Deep shadow */
                    padding: 0; 
                    overflow: visible; /* Allow dots to be outside */
                }
                .carousel-blob {
                    position: absolute;
                    width: 100%;
                    height: 100%;
                    background: radial-gradient(circle, rgba(251, 191, 36, 0.1) 0%, rgba(0,0,0,0) 60%);
                    z-index: 0;
                    pointer-events: none;
                    top: 0;
                    left: 0;
                    border-radius: 40px;
                }
                .carousel-track {
                    display: flex;
                    width: 100%;
                    height: 100%;
                    overflow-x: auto;
                    scroll-snap-type: x mandatory;
                    scroll-behavior: smooth;
                    scrollbar-width: none;
                    -ms-overflow-style: none;
                    z-index: 1;
                    border-radius: 40px; /* Match inner radius */
                    /* Masking handled by border-radius and overflow hidden on track */
                    overflow: hidden; 
                    overflow-x: auto;
                }
                .carousel-track::-webkit-scrollbar {
                    display: none; /* Chrome/Safari */
                }
                .carousel-slide {
                    flex: 0 0 100%;
                    width: 100%;
                    height: 100%;
                    scroll-snap-align: center;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    padding: 0; /* Full bleed */
                }
                .carousel-slide img {
                    width: 100%;
                    height: 100%;
                    object-fit: cover; /* Fill the frame completely */
                    transition: transform 0.3s ease;
                    user-select: none;
                }
                .carousel-dots {
                    position: absolute;
                    bottom: -30px;
                    left: 50%;
                    transform: translateX(-50%);
                    display: flex;
                    gap: 8px;
                    z-index: 2;
                }
                .dot {
                    width: 10px;
                    height: 10px;
                    border-radius: 50%;
                    border: none;
                    background: rgba(255,255,255,0.2);
                    cursor: pointer;
                    transition: all 0.3s ease;
                }
                .dot.active {
                    background: var(--accent);
                    width: 30px;
                    border-radius: 20px;
                }

                /* Mobile Adjustments */
                @media (max-width: 900px) {
                    .container { 
                        grid-template-columns: 1fr !important; 
                        text-align: center; 
                        gap: 2rem !important;
                        padding-bottom: 60px !important; /* Ensure space at bottom of container */
                    }
                    div[style*="maxWidth"] { margin: 0 auto; }
                    div[style*="flexWrap"] { justify-content: center; }
                    
                    .hero-visual { 
                        display: flex !important; 
                        margin-top: 0;
                        width: 100%;
                        justify-content: center;
                        padding-bottom: 60px; /* More space for dots */
                        margin-bottom: 20px; /* Extra safety margin */
                    }
                    .carousel-wrapper {
                        max-width: 100%; 
                        width: 85vw; /* Slightly smaller to ensure full visibility with padding */
                        aspect-ratio: 1/1; 
                    }
                    .carousel-dots {
                        bottom: -50px; /* Move dots lower */
                    }
                }
            `}</style>
        </section>
    );
}
