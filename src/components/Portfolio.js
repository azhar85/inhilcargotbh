'use client';

import { useState } from 'react';
import { ArrowRight, Box, ShieldCheck, Clock } from 'lucide-react';
import Image from 'next/image';

const PORTFOLIO_ITEMS = [
    {
        id: 1,
        title: 'Pindahan Rumah Antar Kota',
        category: 'Pindahan',
        image: '/portfolio_moving_furniture_1765567081549.png',
        desc: 'Layanan pindahan rumah lengkap dengan tim packer profesional.'
    },
    {
        id: 2,
        title: 'Pengiriman Alat Berat',
        category: 'Kargo Berat',
        image: '/portfolio_heavy_equipment_1765567144276.png',
        desc: 'Transportasi excavator ke lokasi konstruksi dengan aman.'
    },
    {
        id: 3,
        title: 'Relokasi Kantor Mandiri',
        category: 'Pindahan Kantor',
        image: '/portfolio_office_relocation_1765567115703.png',
        desc: 'Pindahan peralatan IT dan furniture kantor tanpa mengganggu operasional.'
    },
    {
        id: 4,
        title: 'Ekspedisi Logistik Rutin',
        category: 'Logistik',
        image: '/portfolio_cargo_truck_1765567101854.png',
        desc: 'Pengiriman barang rutin lintas provinsi dengan armada box.'
    }
];

export default function Portfolio() {
    return (
        <section id="portfolio" className="section-padding" style={{ background: 'var(--secondary)' }}>
            <div className="container">
                <div className="text-center" style={{ marginBottom: '60px' }}>
                    <span style={{ color: 'var(--accent)', fontWeight: '600', letterSpacing: '2px', textTransform: 'uppercase', fontSize: '0.9rem' }}>Portofolio</span>
                    <h2 style={{ fontSize: '2.5rem', marginTop: '10px' }}>Pengalaman <span className="text-accent">Pengiriman</span> Kami</h2>
                    <p style={{ maxWidth: '600px', margin: '16px auto 0', color: 'var(--text-dim)' }}>
                        Dokumentasi layanan profesional kami dalam menangani berbagai jenis kebutuhan logistik pelanggan.
                    </p>
                </div>

                <div className="portfolio-grid">
                    {PORTFOLIO_ITEMS.map((item) => (
                        <div key={item.id} className="portfolio-card glass">
                            <div className="image-wrapper">
                                <img src={item.image} alt={item.title} />
                                <div className="overlay">
                                    <span className="category">{item.category}</span>
                                </div>
                            </div>
                            <div className="content">
                                <h3>{item.title}</h3>
                                <p>{item.desc}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            <style jsx>{`
                .portfolio-grid {
                    display: grid;
                    grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
                    gap: 32px;
                }
                .portfolio-card {
                    border-radius: 16px;
                    overflow: hidden;
                    transition: transform 0.3s ease;
                    border: 1px solid rgba(255,255,255,0.05);
                }
                .portfolio-card:hover {
                    transform: translateY(-10px);
                }
                .image-wrapper {
                    position: relative;
                    width: 100%;
                    padding-bottom: 75%; /* 4:3 Aspect Ratio */
                    border-bottom: 1px solid rgba(255,255,255,0.05);
                    background: rgba(255,255,255,0.02);
                }
                .image-wrapper img {
                    position: absolute;
                    top: 0;
                    left: 0;
                    width: 100%;
                    height: 100%;
                    object-fit: cover;
                }
                .overlay {
                    position: absolute;
                    top: 16px;
                    left: 16px;
                }
                .category {
                    background: var(--accent);
                    color: var(--primary);
                    padding: 6px 12px;
                    border-radius: 50px;
                    font-size: 0.8rem;
                    font-weight: 700;
                    text-transform: uppercase;
                }
                .content {
                    padding: 24px;
                }
                .content h3 {
                    color: var(--white);
                    font-size: 1.25rem;
                    margin-bottom: 8px;
                }
                .content p {
                    color: var(--text-dim);
                    font-size: 0.95rem;
                    line-height: 1.5;
                }
            `}</style>
        </section>
    );
}
