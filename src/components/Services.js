import { Truck, Home, Package, MapPin } from 'lucide-react';

const services = [
    {
        icon: <Home size={40} />,
        title: 'Pindahan Rumah',
        desc: 'Layanan pindahan lengkap mulai dari packing, angkut, hingga penataan kembali di lokasi baru.'
    },
    {
        icon: <Truck size={40} />,
        title: 'Sewa Truk',
        desc: 'Berbagai pilihan armada truk (Pick Up, Engkel, Fuso) siap melayani pengiriman dalam dan luar kota.'
    },
    {
        icon: <Package size={40} />,
        title: 'Kirim Barang',
        desc: 'Pengiriman paket besar dan kargo logistik dengan tarif kompetitif dan estimasi waktu akurat.'
    },
    {
        icon: <MapPin size={40} />,
        title: 'Pindahan Kantor',
        desc: 'Solusi relokasi bisnis profesional agar operasional kantor Anda tetap berjalan lancar.'
    }
];

export default function Services() {
    return (
        <section id="layanan" className="section-padding" style={{ background: 'var(--secondary)' }}>
            <div className="container">
                <div className="text-center" style={{ marginBottom: '60px' }}>
                    <h2 style={{ fontSize: '2.5rem' }}>Layanan <span className="text-accent">Unggulan</span></h2>
                    <p style={{ maxWidth: '600px', margin: '0 auto' }}>Kami menyediakan solusi lengkap untuk segala kebutuhan angkutan dan logistik Anda.</p>
                </div>

                <div className="grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '2rem' }}>
                    {services.map((item, index) => (
                        <div key={index} className="service-card text-center" style={{
                            background: 'var(--primary)',
                            padding: '40px 24px',
                            borderRadius: '16px',
                            border: '1px solid rgba(255,255,255,0.05)',
                            transition: 'transform 0.3s ease',
                            cursor: 'pointer'
                        }}>
                            <div style={{
                                color: 'var(--accent)',
                                marginBottom: '24px',
                                background: 'rgba(251, 191, 36, 0.1)',
                                width: '80px',
                                height: '80px',
                                borderRadius: '50%',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                margin: '0 auto 24px auto'
                            }}>
                                {item.icon}
                            </div>
                            <h3 style={{ fontSize: '1.25rem', marginBottom: '16px' }}>{item.title}</h3>
                            <p style={{ fontSize: '0.95rem', color: 'var(--text-dim)', marginBottom: 0 }}>{item.desc}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
