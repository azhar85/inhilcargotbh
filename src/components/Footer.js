import { Truck, Phone, Mail, MapPin, Instagram, Facebook } from 'lucide-react';

export default function Footer() {
    return (
        <footer id="kontak" style={{ background: '#050e1b', padding: '80px 0 24px 0', borderTop: '1px solid rgba(255,255,255,0.05)' }}>
            <div className="container">
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '4rem', marginBottom: '60px' }}>

                    {/* Brand */}
                    <div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '1.5rem', fontWeight: 'bold', color: 'var(--white)', marginBottom: '24px' }}>
                            <Truck size={32} color="var(--accent)" />
                            <span>Inhil<span style={{ color: 'var(--accent)' }}>cargo</span></span>
                        </div>
                        <p>
                            Jasa angkutan dan pindahan terdepan dengan layanan premium dan harga bersahabat.
                        </p>
                    </div>

                    {/* Links */}
                    <div>
                        <h4 style={{ fontSize: '1.2rem', marginBottom: '24px' }}>Tautan Cepat</h4>
                        <ul style={{ display: 'flex', flexDirection: 'column', gap: '12px', color: 'var(--text-dim)' }}>
                            <li><a href="#layanan">Layanan Kami</a></li>
                            <li><a href="#keunggulan">Keunggulan</a></li>
                            <li><a href="#testimoni">Testimoni</a></li>
                            <li><a href="#">Syarat & Ketentuan</a></li>
                        </ul>
                    </div>

                    {/* Contact */}
                    <div>
                        <h4 style={{ fontSize: '1.2rem', marginBottom: '24px' }}>Hubungi Kami</h4>
                        <ul style={{ display: 'flex', flexDirection: 'column', gap: '16px', color: 'var(--text-dim)' }}>
                            <li style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
                                <Phone size={18} color="var(--accent)" />
                                <span>0851-8771-5318</span>
                            </li>
                            <li style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
                                <Instagram size={18} color="var(--accent)" />
                                <span>@inhilcargo</span>
                            </li>
                            <li style={{ display: 'flex', gap: '12px', alignItems: 'start' }}>
                                <MapPin size={18} color="var(--accent)" style={{ marginTop: '4px' }} />
                                <span>Jalan Sabilal, Tembilahan</span>
                            </li>
                        </ul>
                    </div>

                </div>

                {/* Copyright */}
                <div style={{ borderTop: '1px solid rgba(255,255,255,0.05)', paddingTop: '24px', textAlign: 'center', color: 'var(--text-dim)', fontSize: '0.9rem' }}>
                    &copy; {new Date().getFullYear()} Inhilcargo. All rights reserved.
                </div>
            </div>
        </footer>
    );
}
