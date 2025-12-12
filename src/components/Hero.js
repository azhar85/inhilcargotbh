'use client';

import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

export default function Hero() {
    return (
        <section className="hero-section" style={{
            position: 'relative',
            minHeight: '100vh',
            display: 'flex',
            alignItems: 'center',
            paddingTop: '80px',
            overflow: 'hidden',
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

                {/* Visual/Image */}
                <div className="hero-visual" style={{ display: 'flex', justifyContent: 'center' }}>
                    {/* Using a CSS-only visual representation of a "package" or truck to avoid external images for now, or a placeholder */}
                    <div style={{
                        width: '100%',
                        height: '400px',
                        background: 'linear-gradient(135deg, rgba(255,255,255,0.05) 0%, rgba(255,255,255,0.01) 100%)',
                        backdropFilter: 'blur(10px)',
                        borderRadius: '24px',
                        border: '1px solid rgba(255,255,255,0.1)',
                        position: 'relative'
                    }}>
                        {/* Visual Abstract Elements */}
                        <div style={{
                            position: 'absolute', top: '20%', left: '-20px', right: '20px', height: '60%',
                            background: 'var(--secondary)', borderRadius: '16px',
                            zIndex: -1
                        }}></div>
                        <div style={{
                            width: '100%', height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', color: 'rgba(255,255,255,0.2)'
                        }}>
                            <div style={{ fontSize: '5rem', fontWeight: 'bold' }}>IMG</div>
                            <p>High Quality Cargo Illustration</p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Mobile Adjustments */}
            <style jsx>{`
        @media (max-width: 900px) {
          .container { grid-template-columns: 1fr !important; text-align: center; }
          div[style*="maxWidth"] { margin: 0 auto; }
          div[style*="flexWrap"] { justify-content: center; }
          .hero-visual { display: none !important; }
        }
      `}</style>
        </section>
    );
}
