import { NextResponse } from 'next/server';
import pool from '@/lib/db/mysql';
import { bookingSchema } from '@/lib/validation/schema';
import { sendNotificationEmail } from '@/lib/email/mailer';

export async function POST(request: Request) {
  try {
    const json = await request.json();
    const parsed = bookingSchema.safeParse(json);

    if (!parsed.success) {
      return NextResponse.json(
        { error: 'Invalid data', details: parsed.error.format() },
        { status: 400 }
      );
    }

    const { name, phone, email, service } = parsed.data;

    const query = `
      INSERT INTO bookings (name, phone, email, service, status, created_at)
      VALUES (?, ?, ?, ?, 'pending', NOW())
    `;

    const [result] = await pool.execute(query, [name, phone, email || null, service]);

    // Send Email
    await sendNotificationEmail({ name, phone, email, service, type: 'Booking' });

    // Generate WhatsApp URL
    const whatsappMessage = encodeURIComponent(
      `📌 New Cleaning Service Booking\n\nName: ${name}\nPhone: ${phone}\nEmail: ${email || 'N/A'}\nService: ${service}`
    );
    const whatsappNumber = "919942208901";
    const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${whatsappMessage}`;

    return NextResponse.json({ success: true, result, whatsappUrl }, { status: 201 });
  } catch (error) {
    console.error('Booking Error:', error);
    return NextResponse.json(
      { error: 'Internal Server Error' },
      { status: 500 }
    );
  }
}
