import { ShieldCheck, Clock, Award } from 'lucide-react';

const features = [
    {
        icon: <ShieldCheck size={32} />,
        title: 'Aman & Bergaransi',
        desc: 'Kami menjamin keamanan barang Anda dengan asuransi pengiriman dan tim profesional yang terlatih.'
    },
    {
        icon: <Clock size={32} />,
        title: 'Tepat Waktu',
        desc: 'Komitmen kami adalah mengirimkan barang Anda sesuai jadwal yang disepakati tanpa keterlambatan.'
    },
    {
        icon: <Award size={32} />,
        title: 'Pelayanan Terbaik',
        desc: 'Ratusan pelanggan puas dengan layanan ramah dan responsif dari tim customer service kami.'
    }
];

export default function WhyUs() {
    return (
        <section id="keunggulan" className="section-padding" style={{ background: 'var(--primary)' }}>
            <div className="container">
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '4rem', alignItems: 'center' }}>

                    {/* Text Content */}
                    <div>
                        <h2 style={{ fontSize: '2.5rem', marginBottom: '24px' }}>Kenapa Memilih <span className="text-accent">Inhilcargo</span>?</h2>
                        <p style={{ marginBottom: '32px', fontSize: '1.1rem' }}>
                            Kami bukan sekadar jasa angkutan biasa. Kami adalah mitra logistik yang mengerti betapa berharganya barang Anda.
                        </p>

                        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
                            {features.map((item, index) => (
                                <div key={index} style={{ display: 'flex', gap: '20px' }}>
                                    <div style={{
                                        minWidth: '60px', height: '60px',
                                        background: 'rgba(255,255,255,0.05)',
                                        borderRadius: '12px',
                                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                                        color: 'var(--accent)'
                                    }}>
                                        {item.icon}
                                    </div>
                                    <div>
                                        <h4 style={{ fontSize: '1.1rem', marginBottom: '8px' }}>{item.title}</h4>
                                        <p style={{ fontSize: '0.95rem', margin: 0 }}>{item.desc}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Abstract Visual / Stats */}
                    <div style={{
                        background: 'linear-gradient(135deg, var(--secondary) 0%, var(--primary) 100%)',
                        padding: '40px',
                        borderRadius: '24px',
                        border: '1px solid rgba(255,255,255,0.05)',
                        boxShadow: 'var(--shadow-lg)'
                    }}>
                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px', textAlign: 'center' }}>
                            {[
                                { num: '5K+', label: 'Pengiriman' },
                                { num: '500+', label: 'Pelanggan' },
                                { num: '100%', label: 'Aman' },
                                { num: '24/7', label: 'Support' }
                            ].map((stat, i) => (
                                <div key={i} style={{ padding: '20px', background: 'rgba(255,255,255,0.03)', borderRadius: '16px' }}>
                                    <div style={{ fontSize: '2.5rem', fontWeight: 'bold', color: 'var(--accent)' }}>{stat.num}</div>
                                    <div style={{ fontSize: '0.9rem', color: 'var(--text-dim)' }}>{stat.label}</div>
                                </div>
                            ))}
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
}
