'use client';

import { useState } from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { PRICING_DATA } from '@/data/pricing';
import { Truck, Users, MapPin, Send } from 'lucide-react';

export default function OrderPage() {
    const [formData, setFormData] = useState({
        name: '',
        phone: '',
        fleet: 'pickup',
        route: 'Dalam Kota Tembilahan',
        labor: 'Muat bongkar sendiri',
        details: ''
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        const message = `Halo Inhilcargo, saya ingin pesan angkutan.%0A%0A*Nama*: ${formData.name}%0A*No HP*: ${formData.phone}%0A*Armada*: ${formData.fleet === 'pickup' ? 'PICKUP' : 'VIAR (Roda 3)'}%0A*Rute*: ${formData.route}%0A*Tenaga Kerja*: ${formData.labor}%0A*Detail Barang*: ${formData.details}%0A%0AMohon info ketersediaan dan harga fix-nya. Terima kasih.`;

        window.open(`https://wa.me/6285187715318?text=${message}`, '_blank');
    };

    const currentRoutes = PRICING_DATA[formData.fleet].routes;
    const currentPrice = currentRoutes.find(r => r.name === formData.route)?.range || '-';

    return (
        <main style={{ background: 'var(--primary)', minHeight: '100vh', paddingBottom: '80px' }}>
            <Navbar />

            <div className="container" style={{ paddingTop: '120px' }}>
                <h1 className="text-center" style={{ marginBottom: '40px' }}>Formulir <span className="text-accent">Pemesanan</span></h1>

                <div className="order-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4rem' }}>

                    {/* Order Form */}
                    <div className="glass" style={{ padding: '32px', borderRadius: '16px', height: 'fit-content' }}>
                        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>

                            <div>
                                <label style={{ display: 'block', marginBottom: '8px', color: 'var(--text-dim)' }}>Nama Lengkap</label>
                                <input required type="text" value={formData.name} onChange={e => setFormData({ ...formData, name: e.target.value })}
                                    style={{ width: '100%', padding: '12px', borderRadius: '8px', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', color: 'white' }} />
                            </div>

                            <div>
                                <label style={{ display: 'block', marginBottom: '8px', color: 'var(--text-dim)' }}>Nomor WhatsApp</label>
                                <input required type="tel" value={formData.phone} onChange={e => setFormData({ ...formData, phone: e.target.value })}
                                    style={{ width: '100%', padding: '12px', borderRadius: '8px', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', color: 'white' }} />
                            </div>

                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                                <div>
                                    <label style={{ display: 'block', marginBottom: '8px', color: 'var(--text-dim)' }}>Pilih Armada</label>
                                    <div style={{ position: 'relative' }}>
                                        <Truck size={18} style={{ position: 'absolute', left: '12px', top: '14px', color: 'var(--accent)' }} />
                                        <select value={formData.fleet} onChange={e => setFormData({ ...formData, fleet: e.target.value, route: PRICING_DATA[e.target.value].routes[0].name })}
                                            style={{ width: '100%', padding: '12px 12px 12px 40px', borderRadius: '8px', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', color: 'white' }}>
                                            <option value="pickup">PICKUP</option>
                                            <option value="viar">VIAR (Roda 3)</option>
                                        </select>
                                    </div>
                                </div>

                                <div>
                                    <label style={{ display: 'block', marginBottom: '8px', color: 'var(--text-dim)' }}>Tenaga Kerja</label>
                                    <div style={{ position: 'relative' }}>
                                        <Users size={18} style={{ position: 'absolute', left: '12px', top: '14px', color: 'var(--accent)' }} />
                                        <select value={formData.labor} onChange={e => setFormData({ ...formData, labor: e.target.value })}
                                            style={{ width: '100%', padding: '12px 12px 12px 40px', borderRadius: '8px', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', color: 'white' }}>
                                            {PRICING_DATA.labor.map((l, i) => (
                                                <option key={i} value={l.name}>{l.name}</option>
                                            ))}
                                        </select>
                                    </div>
                                </div>
                            </div>

                            <div>
                                <label style={{ display: 'block', marginBottom: '8px', color: 'var(--text-dim)' }}>Rute Pengiriman</label>
                                <div style={{ position: 'relative' }}>
                                    <MapPin size={18} style={{ position: 'absolute', left: '12px', top: '14px', color: 'var(--accent)' }} />
                                    <select value={formData.route} onChange={e => setFormData({ ...formData, route: e.target.value })}
                                        style={{ width: '100%', padding: '12px 12px 12px 40px', borderRadius: '8px', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', color: 'white' }}>
                                        {currentRoutes.map((r, i) => (
                                            <option key={i} value={r.name}>{r.name}</option>
                                        ))}
                                    </select>
                                </div>
                            </div>

                            {/* Price Estimate Highlight */}
                            <div style={{ background: 'rgba(251, 191, 36, 0.1)', border: '1px solid var(--accent)', padding: '16px', borderRadius: '8px', marginTop: '8px' }}>
                                <div style={{ fontSize: '0.9rem', color: 'var(--accent)' }}>Estimasi Harga Rute:</div>
                                <div style={{ fontSize: '1.2rem', fontWeight: 'bold' }}>{currentPrice}</div>
                            </div>

                            <div>
                                <label style={{ display: 'block', marginBottom: '8px', color: 'var(--text-dim)' }}>Detail Barang (Opsional)</label>
                                <textarea rows="3" placeholder="Contoh: Lemari 2 pintu, Kasur, Kulkas..." value={formData.details} onChange={e => setFormData({ ...formData, details: e.target.value })}
                                    style={{ width: '100%', padding: '12px', borderRadius: '8px', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', color: 'white' }} />
                            </div>

                            <button type="submit" className="btn btn-solid" style={{ width: '100%', display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '10px' }}>
                                <Send size={18} /> Pesan via WhatsApp
                            </button>
                        </form>
                    </div>

                    {/* Pricing Info */}
                    <div>
                        <h3 style={{ marginBottom: '24px' }}>Daftar Harga Lengkap</h3>

                        <div style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
                            {/* Fleet Prices */}
                            <div>
                                <h4 style={{ color: 'var(--accent)', marginBottom: '16px' }}>{PRICING_DATA[formData.fleet].name}</h4>
                                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                                    {currentRoutes.map((r, i) => (
                                        <div key={i} style={{ display: 'flex', justifyContent: 'space-between', padding: '12px', background: 'rgba(255,255,255,0.02)', borderRadius: '8px', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                                            <span style={{ color: 'var(--text-light)' }}>{r.name}</span>
                                            <span style={{ fontWeight: 'bold', color: 'var(--white)' }}>{r.range}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* Labor Prices */}
                            <div>
                                <h4 style={{ color: 'var(--accent)', marginBottom: '16px' }}>Biaya Tenaga Kerja</h4>
                                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                                    {PRICING_DATA.labor.map((l, i) => (
                                        <div key={i} style={{ display: 'flex', justifyContent: 'space-between', padding: '12px', background: 'rgba(255,255,255,0.02)', borderRadius: '8px' }}>
                                            <span style={{ color: 'var(--text-light)' }}>{l.name}</span>
                                            <span style={{ fontWeight: 'bold', color: 'var(--white)' }}>{l.price}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>

                        </div>
                    </div>

                </div>
            </div>

            {/* Mobile Styling */}
            <style jsx>{`
        @media (max-width: 900px) {
          .order-grid { grid-template-columns: 1fr !important; gap: 2rem !important; }
        }
      `}</style>

            <div style={{ marginTop: '80px' }}>
                <Footer />
            </div>
        </main>
    );
}
