import { NextResponse } from 'next/server';

export async function POST(request) {
    try {
        const body = await request.json();
        const { name, phone, fleet, pickupLocation, deliveryLocation, labor, details, estimatedPrice } = body;

        // Basic validation
        if (!name || !phone) {
            return NextResponse.json(
                { success: false, message: 'Nama dan Nomor WhatsApp wajib diisi' },
                { status: 400 }
            );
        }

        // Format the message
        const message = `Halo Admin, ada pesanan baru dari Website Inhilcargo:

*Nama*: ${name}
*No HP*: ${phone}
*Armada*: ${fleet === 'pickup' ? 'PICKUP' : 'VIAR (Roda 3)'}
*Lokasi Jemput*: ${pickupLocation}
*Lokasi Antar*: ${deliveryLocation}
*Tenaga Kerja*: ${labor}
*Detail Barang*: ${details || '-'}

*Estimasi Harga*: ${estimatedPrice || '-'}

Mohon segera diproses. Terima kasih.`;

        // Foonte API configuration
        const token = '1yrZ8cZJ5ZTYYe9dGXCV';
        const target = '6281266267341-1629975737@g.us';

        const formData = new FormData();
        formData.append('target', target);
        formData.append('message', message);
        // formData.append('url', ''); // Optional: Add if needed
        // formData.append('filename', ''); // Optional: Add if needed

        const response = await fetch('https://api.fonnte.com/send', {
            method: 'POST',
            headers: {
                Authorization: token,
            },
            body: formData,
        });

        const result = await response.json();

        if (result.status) {
            return NextResponse.json({ success: true, daa: result });
        } else {
            console.error('Foonte Error:', result);
            return NextResponse.json(
                { success: false, message: result.reason || 'Gagal mengirim pesan' },
                { status: 500 }
            );
        }

    } catch (error) {
        console.error('Internal Server Error:', error);
        return NextResponse.json(
            { success: false, message: 'Terjadi kesalahan pada server' },
            { status: 500 }
        );
    }
}
