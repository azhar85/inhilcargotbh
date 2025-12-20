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

    const [isLoading, setIsLoading] = useState(false);
    const [showSuccess, setShowSuccess] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsLoading(true);

        try {
            const response = await fetch('/api/send-order', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(formData),
            });

            const result = await response.json();

            if (result.success) {
                setShowSuccess(true);
                setFormData(prev => ({ ...prev, details: '' }));
            } else {
                alert('Gagal mengirim pesanan: ' + (result.message || 'Unknown error'));
            }
        } catch (error) {
            console.error('Submission error:', error);
            alert('Terjadi kesalahan jaringan. Silakan coba lagi.');
        } finally {
            setIsLoading(false);
        }
    };

    const currentRoutes = PRICING_DATA[formData.fleet].routes;
    const currentPrice = currentRoutes.find(r => r.name === formData.route)?.range || '-';

    return (
        <main className="main-wrapper">
            <Navbar />

            <div className="container page-container">
                <header className="page-header">
                    <h1 className="text-center section-title">Formulir <span className="text-accent">Pemesanan</span></h1>
                    <p className="text-center section-subtitle">Lengkapi data di bawah ini untuk pemesanan cepat via WhatsApp</p>
                </header>

                <div className="order-grid">

                    {/* Order Form */}
                    <div className="glass form-card">
                        <form onSubmit={handleSubmit} className="order-form">

                            <div className="form-group">
                                <label>Nama Lengkap</label>
                                <input
                                    required
                                    type="text"
                                    placeholder="Nama Anda"
                                    value={formData.name}
                                    onChange={e => setFormData({ ...formData, name: e.target.value })}
                                />
                            </div>

                            <div className="form-group">
                                <label>Nomor WhatsApp</label>
                                <input
                                    required
                                    type="tel"
                                    placeholder="Contoh: 08123456789"
                                    value={formData.phone}
                                    onChange={e => setFormData({ ...formData, phone: e.target.value })}
                                />
                            </div>

                            <div className="form-row">
                                <div className="form-group">
                                    <label>Pilih Armada</label>
                                    <div className="select-wrapper">
                                        <Truck size={18} className="icon" />
                                        <select
                                            value={formData.fleet}
                                            onChange={e => setFormData({ ...formData, fleet: e.target.value, route: PRICING_DATA[e.target.value].routes[0].name })}
                                        >
                                            <option value="pickup">PICKUP</option>
                                            <option value="viar">VIAR (Roda 3)</option>
                                        </select>
                                    </div>
                                </div>

                                <div className="form-group">
                                    <label>Tenaga Kerja</label>
                                    <div className="select-wrapper">
                                        <Users size={18} className="icon" />
                                        <select
                                            value={formData.labor}
                                            onChange={e => setFormData({ ...formData, labor: e.target.value })}
                                        >
                                            {PRICING_DATA.labor.map((l, i) => (
                                                <option key={i} value={l.name}>{l.name}</option>
                                            ))}
                                        </select>
                                    </div>
                                </div>
                            </div>

                            <div className="form-group">
                                <label>Rute Pengiriman</label>
                                <div className="select-wrapper">
                                    <MapPin size={18} className="icon" />
                                    <select
                                        value={formData.route}
                                        onChange={e => setFormData({ ...formData, route: e.target.value })}
                                    >
                                        {currentRoutes.map((r, i) => (
                                            <option key={i} value={r.name}>{r.name}</option>
                                        ))}
                                    </select>
                                </div>
                            </div>

                            {/* Price Estimate Highlight */}
                            <div className="price-estimate">
                                <div className="estimate-header">
                                    <span className="estimate-label">Estimasi Harga Rute:</span>
                                    <span className="estimate-value">{currentPrice}</span>
                                </div>
                                <p className="estimate-note">*Harga belum termasuk jasa angkut (jika ada)</p>
                            </div>

                            <div className="form-group">
                                <label>Detail Barang (Opsional)</label>
                                <textarea
                                    rows="3"
                                    placeholder="Contoh: Lemari 2 pintu, Kasur, Kulkas..."
                                    value={formData.details}
                                    onChange={e => setFormData({ ...formData, details: e.target.value })}
                                />
                            </div>

                            <button
                                type="submit"
                                className="btn btn-solid submit-btn"
                                disabled={isLoading}
                                style={{ opacity: isLoading ? 0.7 : 1, cursor: isLoading ? 'not-allowed' : 'pointer' }}
                            >
                                {isLoading ? (
                                    'Mengirim...'
                                ) : (
                                    <>
                                        <Send size={18} /> Kirim Pesanan Sekarang
                                    </>
                                )}
                            </button>
                        </form>
                    </div>

                    {/* Pricing Info */}
                    <div className="pricing-info">
                        <h3>Daftar Harga Lengkap</h3>

                        <div className="pricing-groups">
                            {/* Fleet Prices */}
                            <div className="pricing-group">
                                <h4>{PRICING_DATA[formData.fleet].name}</h4>
                                <div className="price-list">
                                    {currentRoutes.map((r, i) => (
                                        <div key={i} className="price-item">
                                            <span className="route-name">{r.name}</span>
                                            <span className="route-price">{r.range}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* Labor Prices */}
                            <div className="pricing-group">
                                <h4>Biaya Tenaga Kerja</h4>
                                <div className="price-list">
                                    {PRICING_DATA.labor.map((l, i) => (
                                        <div key={i} className="price-item">
                                            <span className="work-name">{l.name}</span>
                                            <span className="work-price">{l.price}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>

                        </div>
                    </div>

                </div>

                {/* Success Modal */}
                {showSuccess && (
                    <div className="modal-overlay">
                        <div className="modal-content glass">
                            <div className="modal-icon-wrapper">
                                <div className="modal-icon">✓</div>
                            </div>
                            <h2>Pesanan Terkirim!</h2>
                            <p>Data pesanan Anda telah berhasil dikirim ke Admin. Kami akan segera menghubungi nomor WhatsApp Anda untuk konfirmasi selanjutnya.</p>
                            <button className="btn btn-solid" onClick={() => setShowSuccess(false)}>Tutup</button>
                        </div>
                    </div>
                )}
            </div>

            <style jsx>{`
                .main-wrapper {
                    background: var(--primary);
                    min-height: 100vh;
                    padding-bottom: 80px;
                }
                .page-container {
                    padding-top: 120px;
                    max-width: 1200px;
                    margin: 0 auto;
                    padding-left: 24px;
                    padding-right: 24px;
                }
                .page-header {
                    margin-bottom: 40px;
                }
                .section-title {
                    font-size: 2.5rem;
                    margin-bottom: 12px;
                }
                .section-subtitle {
                    color: var(--text-dim);
                    max-width: 600px;
                    margin: 0 auto;
                }
                .order-grid {
                    display: grid;
                    grid-template-columns: 1.2fr 0.8fr;
                    gap: 4rem;
                    align-items: start;
                }
                .form-card {
                    padding: 32px;
                    border-radius: 16px;
                    height: fit-content;
                    border: 1px solid rgba(255,255,255,0.05);
                }
                .order-form {
                    display: flex;
                    flex-direction: column;
                    gap: 24px;
                }
                .form-group label {
                    display: block;
                    margin-bottom: 8px;
                    color: var(--text-light);
                    font-size: 0.95rem;
                    font-weight: 500;
                }
                .form-group input, 
                .form-group textarea, 
                .form-group select {
                    width: 100%;
                    padding: 14px;
                    border-radius: 8px;
                    background: rgba(255,255,255,0.03);
                    border: 1px solid rgba(255,255,255,0.1);
                    color: white;
                    font-size: 1rem;
                    transition: all 0.2s;
                    font-family: inherit;
                }
                .form-group input:focus, 
                .form-group textarea:focus, 
                .form-group select:focus {
                    outline: none;
                    border-color: var(--accent);
                    background: rgba(255,255,255,0.08);
                }
                .form-row {
                    display: grid;
                    grid-template-columns: 1fr 1fr;
                    gap: 20px;
                }
                .select-wrapper {
                    position: relative;
                }
                .select-wrapper :global(.icon) {
                    position: absolute;
                    left: 14px;
                    top: 16px;
                    color: var(--accent);
                    pointer-events: none;
                }
                .select-wrapper select {
                    padding-left: 44px;
                    appearance: none;
                    cursor: pointer;
                }
                .price-estimate {
                    background: rgba(251, 191, 36, 0.05);
                    border: 1px solid rgba(251, 191, 36, 0.3);
                    padding: 20px;
                    border-radius: 12px;
                }
                .estimate-header {
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                    margin-bottom: 4px;
                }
                .estimate-label {
                    color: var(--accent);
                    font-weight: 500;
                }
                .estimate-value {
                    font-size: 1.4rem;
                    font-weight: 700;
                    color: var(--white);
                }
                .estimate-note {
                    font-size: 0.85rem;
                    color: var(--text-dim);
                }
                .submit-btn {
                    width: 100%;
                    display: flex;
                    justify-content: center;
                    align-items: center;
                    gap: 12px;
                    padding: 16px;
                    font-size: 1.1rem;
                    border-radius: 8px;
                    margin-top: 8px;
                }
                
                /* Pricing Info Styles */
                .pricing-info h3 {
                    margin-bottom: 24px;
                    font-size: 1.5rem;
                }
                .pricing-groups {
                    display: flex;
                    flex-direction: column;
                    gap: 32px;
                }
                .pricing-group h4 {
                    color: var(--accent);
                    margin-bottom: 16px;
                    font-size: 1.1rem;
                    border-bottom: 2px solid rgba(251, 191, 36, 0.2);
                    padding-bottom: 8px;
                    display: inline-block;
                }
                .price-list {
                    display: flex;
                    flex-direction: column;
                    gap: 12px;
                }
                .price-item {
                    display: flex;
                    justify-content: space-between;
                    padding: 14px;
                    background: rgba(255,255,255,0.02);
                    border-radius: 8px;
                    transition: background 0.2s;
                }
                .price-item:hover {
                    background: rgba(255,255,255,0.05);
                }
                .route-name, .work-name {
                    color: var(--text-light);
                    font-size: 0.95rem;
                }
                .route-price, .work-price {
                    font-weight: 600;
                    color: var(--white);
                }

                /* Modal Styles */
                .modal-overlay {
                    position: fixed;
                    top: 0;
                    left: 0;
                    right: 0;
                    bottom: 0;
                    background: rgba(0,0,0,0.8);
                    display: flex;
                    justify-content: center;
                    align-items: center;
                    z-index: 1000;
                    padding: 20px;
                }
                .modal-content {
                    background: var(--card-bg); /* Fallback */
                    padding: 40px;
                    border-radius: 20px;
                    text-align: center;
                    max-width: 400px;
                    width: 100%;
                    border: 1px solid rgba(255,255,255,0.1);
                    animation: popIn 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275);
                }
                .modal-icon-wrapper {
                    width: 70px;
                    height: 70px;
                    background: rgba(251, 191, 36, 0.1); /* Accent color dim */
                    border-radius: 50%;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    margin: 0 auto 24px;
                }
                .modal-icon {
                    font-size: 32px;
                    color: var(--accent);
                }
                .modal-content h2 {
                    font-size: 1.5rem;
                    margin-bottom: 12px;
                    color: white;
                }
                .modal-content p {
                    color: var(--text-dim);
                    margin-bottom: 24px;
                    line-height: 1.5;
                }
                @keyframes popIn {
                    from { transform: scale(0.8); opacity: 0; }
                    to { transform: scale(1); opacity: 1; }
                }

                @media (max-width: 1024px) {
                    .order-grid {
                        grid-template-columns: 1fr; /* Stack vertically on tablet/mobile */
                        gap: 3rem;
                    }
                    .pricing-info {
                        padding-top: 2rem;
                        border-top: 1px solid rgba(255,255,255,0.1);
                    }
                }

                @media (max-width: 768px) {
                    .page-container {
                        padding-top: 100px;
                        padding-left: 16px;
                        padding-right: 16px;
                    }
                    .section-title {
                        font-size: 2rem;
                    }
                    .form-card {
                        padding: 24px 20px;
                    }
                    .form-row {
                        grid-template-columns: 1fr; /* Stack inputs */
                    }
                    .estimate-header {
                        flex-direction: column;
                        align-items: flex-start;
                        gap: 8px;
                    }
                }
            `}</style>

            <div style={{ marginTop: '80px' }}>
                <Footer />
            </div>
        </main>
    );
}
