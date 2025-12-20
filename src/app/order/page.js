'use client';

import { useState } from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { PRICING_DATA } from '@/data/pricing';
import { Truck, Users, MapPin, Send } from 'lucide-react';

export default function OrderPage() {
    const LOCATIONS = [
        'Tembilahan',
        'Tempuling',
        'Rumbai',
        'Kempas',
        'INHU (Rengat & Sekitar)',
        'Teluk Pinang',
        'Pekanbaru'
    ];

    const [formData, setFormData] = useState({
        name: '',
        phone: '',
        fleet: 'viar',
        pickupLocation: 'Tembilahan',
        deliveryLocation: 'Tembilahan',
        labor: 'Muat bongkar sendiri',
        details: ''
    });

    const [isLoading, setIsLoading] = useState(false);
    const [showSuccess, setShowSuccess] = useState(false);

    // Helper to parse price string to number
    const parsePrice = (priceStr) => {
        if (!priceStr || priceStr === '-') return 0;
        return parseInt(priceStr.replace(/[^0-9]/g, '')) || 0;
    };

    // Helper to format number to IDR currency
    const formatCurrency = (num) => {
        return new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits: 0 }).format(num);
    };

    const calculateEstimation = () => {
        const { fleet, pickupLocation, deliveryLocation, labor } = formData;
        const fleetData = PRICING_DATA[fleet];

        let baseRangeStr = '-';

        // 1. Determine Route Price
        if (pickupLocation === deliveryLocation) {
            // Assume strict "Dalam Kota Tembilahan" logic for same location if it's Tembilahan
            // For other same-locations, we might default to same price OR 'Hubungi Admin'
            // For now, let's map ANY same-location to the "Dalam Kota Tembilahan" price as a baseline
            const localRoute = fleetData.routes.find(r => r.name.toLowerCase().includes('dalam kota'));
            if (localRoute) baseRangeStr = localRoute.range;
        } else {
            // Check for Route X - Y or Y - X
            // The data format is "Tembilahan – Tempuling"
            const routeName1 = `${pickupLocation} – ${deliveryLocation}`;
            const routeName2 = `${deliveryLocation} – ${pickupLocation}`;

            const foundRoute = fleetData.routes.find(r =>
                r.name === routeName1 || r.name === routeName2
            );

            if (foundRoute) {
                baseRangeStr = foundRoute.range;
            } else {
                // If one is Tembilahan, we might find it partially? 
                // The data is consistent with "Tembilahan – [Location]" format.
                // If we are doing Tempuling -> Kempas, likely return undefined (-)
            }
        }

        if (baseRangeStr === '-') return { text: 'Hubungi Admin', min: 0, max: 0 };

        // 2. Parse Range
        const parts = baseRangeStr.split('–').map(s => s.trim());
        let minPrice = parsePrice(parts[0]);
        let maxPrice = parsePrice(parts[1]);

        // 3. Add Labor Cost
        const laborItem = PRICING_DATA.labor.find(l => l.name === labor);
        const laborCost = laborItem ? parsePrice(laborItem.price) : 0;

        minPrice += laborCost;
        maxPrice += laborCost;

        return {
            text: `${formatCurrency(minPrice)} – ${formatCurrency(maxPrice)}`,
            min: minPrice,
            max: maxPrice,
            base: baseRangeStr,
            labor: laborCost
        };
    };

    const estimation = calculateEstimation();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsLoading(true);

        const payload = {
            ...formData,
            estimatedPrice: estimation.text
        };

        try {
            const response = await fetch('/api/send-order', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(payload),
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

    return (
        <main className="main-wrapper">
            <Navbar />

            <div className="container page-container">
                <header className="page-header">
                    <h1 className="text-center section-title">Formulir <span className="text-accent">Pemesanan</span></h1>
                    <p className="text-center section-subtitle">Lengkapi data di bawah ini untuk pemesanan cepat via WhatsApp</p>
                </header>

                <div className="order-grid center-grid">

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
                                            onChange={e => setFormData({ ...formData, fleet: e.target.value })}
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
                                                <option key={i} value={l.name}>{l.name} {l.price !== 'Rp 0' ? `(+${l.price})` : ''}</option>
                                            ))}
                                        </select>
                                    </div>
                                </div>
                            </div>

                            <div className="form-row">
                                <div className="form-group">
                                    <label>Lokasi Jemput</label>
                                    <div className="select-wrapper">
                                        <MapPin size={18} className="icon" />
                                        <select
                                            value={formData.pickupLocation}
                                            onChange={e => setFormData({ ...formData, pickupLocation: e.target.value })}
                                        >
                                            {LOCATIONS.map((loc, i) => (
                                                <option key={i} value={loc}>{loc}</option>
                                            ))}
                                        </select>
                                    </div>
                                </div>

                                <div className="form-group">
                                    <label>Lokasi Antar</label>
                                    <div className="select-wrapper">
                                        <MapPin size={18} className="icon" />
                                        <select
                                            value={formData.deliveryLocation}
                                            onChange={e => setFormData({ ...formData, deliveryLocation: e.target.value })}
                                        >
                                            {LOCATIONS.map((loc, i) => (
                                                <option key={i} value={loc}>{loc}</option>
                                            ))}
                                        </select>
                                    </div>
                                </div>
                            </div>

                            {/* Price Estimate Highlight */}
                            <div className="price-estimate">
                                <div className="estimate-header">
                                    <span className="estimate-label">Estimasi Harga Total:</span>
                                    <span className="estimate-value">{estimation.text}</span>
                                </div>
                                <p className="estimate-note">
                                    *Harga sudah termasuk estimasi jasa angkut (jika dipilih)
                                </p>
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
                    max-width: 1000px; /* Reduced from 1200px since we removed the sidebar info */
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
                    grid-template-columns: 1fr;
                    gap: 4rem;
                    align-items: start;
                }
                .center-grid {
                    display: flex;
                    justify-content: center;
                }
                .form-card {
                    padding: 32px;
                    border-radius: 16px;
                    height: fit-content;
                    border: 1px solid rgba(255,255,255,0.05);
                    width: 100%;
                    max-width: 700px; /* Make form wider since it's standalone */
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
