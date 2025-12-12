'use client';

import { useState, useEffect } from 'react';
import { Menu, X, Truck } from 'lucide-react';
import Link from 'next/link';

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 20);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <nav className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'glass shadow-lg py-4' : 'bg-transparent py-6'}`}
            style={{
                position: 'fixed',
                top: 0,
                width: '100%',
                zIndex: 100,
                transition: 'all 0.3s ease',
                background: scrolled ? 'rgba(10, 25, 47, 0.9)' : 'transparent',
                backdropFilter: scrolled ? 'blur(10px)' : 'none',
                padding: scrolled ? '15px 0' : '25px 0',
                borderBottom: scrolled ? '1px solid rgba(255,255,255,0.05)' : 'none'
            }}>
            <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                {/* Logo */}
                <Link href="/" style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '1.5rem', fontWeight: 'bold', color: 'var(--white)' }}>
                    <Truck size={32} color="var(--accent)" />
                    <span>Inhil<span style={{ color: 'var(--accent)' }}>cargo</span></span>
                </Link>

                {/* Desktop Menu */}
                <div className="desktop-menu" style={{ display: 'none' }}>
                    <style jsx>{`
             @media (min-width: 769px) {
               .desktop-menu { display: flex !important; gap: 32px; align-items: center; }
               .mobile-toggle { display: none !important; }
             }
           `}</style>
                    {['Layanan', 'Keunggulan', 'Testimoni'].map((item) => (
                        <Link key={item} href={`/#${item.toLowerCase()}`} className="nav-link" style={{ fontWeight: 500 }}>
                            {item}
                        </Link>
                    ))}
                    <Link href="/#kontak" className="btn btn-primary" style={{ padding: '8px 20px', fontSize: '0.9rem' }}>
                        Hubungi Kami
                    </Link>
                </div>

                {/* Mobile Toggle */}
                <button className="mobile-toggle" onClick={() => setIsOpen(!isOpen)} style={{ background: 'none', border: 'none', color: 'var(--white)', cursor: 'pointer' }}>
                    {isOpen ? <X size={28} /> : <Menu size={28} />}
                </button>

                {/* Mobile Menu Overlay */}
                {isOpen && (
                    <div style={{
                        position: 'absolute',
                        top: '100%',
                        left: 0,
                        width: '100%',
                        background: 'var(--secondary)',
                        padding: '2rem',
                        boxShadow: '0 10px 30px rgba(0,0,0,0.5)',
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '1.5rem',
                        textAlign: 'center'
                    }}>
                        {['Layanan', 'Keunggulan', 'Testimoni', 'Kontak'].map((item) => (
                            <Link key={item} href={`/#${item.toLowerCase()}`} onClick={() => setIsOpen(false)} style={{ fontSize: '1.1rem', color: 'var(--text-light)' }}>
                                {item}
                            </Link>
                        ))}
                    </div>
                )}
            </div>
        </nav >
    );
}
