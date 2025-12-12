const reviews = [
    {
        name: "Budi Santoso",
        role: "Pemilik Toko Mebel",
        text: "Sangat puas dengan layanan Inhilcargo. Pengiriman barang dagangan saya selalu tepat waktu dan kondisinya aman sampai tujuan."
    },
    {
        name: "Siti Rahmawati",
        role: "Ibu Rumah Tangga",
        text: "Pindahan rumah jadi tidak stress berkat tim Inhilcargo yang cekatan. Packing rapih dan barang-barang pecah belah aman semua."
    },
    {
        name: "PT Maju Jaya",
        role: "Corporate Client",
        text: "Partner logistik terbaik untuk distribusi produk kami. Harga kompetitif dan pelayanan sangat profesional."
    }
];

export default function Testimonials() {
    return (
        <section id="testimoni" className="section-padding" style={{ background: 'var(--secondary)' }}>
            <div className="container text-center">
                <h2 style={{ marginBottom: '60px' }}>Apa Kata <span className="text-accent">Mereka</span></h2>

                <div className="grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
                    {reviews.map((review, index) => (
                        <div key={index} style={{
                            background: 'var(--primary)',
                            padding: '32px',
                            borderRadius: '16px',
                            textAlign: 'left',
                            border: '1px solid rgba(255,255,255,0.05)'
                        }}>
                            <div style={{ color: 'var(--accent)', fontSize: '2rem', marginBottom: '16px' }}>"</div>
                            <p style={{ fontStyle: 'italic', marginBottom: '24px', opacity: 0.9 }}>{review.text}</p>
                            <div>
                                <h4 style={{ fontSize: '1.1rem', marginBottom: '4px' }}>{review.name}</h4>
                                <div style={{ fontSize: '0.9rem', color: 'var(--text-dim)' }}>{review.role}</div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
