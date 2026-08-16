import { NextResponse } from 'next/server';
import { contactSchema } from '@/lib/validation/schema';

export async function POST(request: Request) {
  try {
    const json = await request.json();
    
    // Check honeypot field (anti-spam)
    if (json.website && json.website.length > 0) {
      // Silently succeed for bots
      return NextResponse.json({ success: true, leadId: 'ADL-BOT-REJECT' }, { status: 201 });
    }

    const parsed = contactSchema.safeParse(json);

    if (!parsed.success) {
      return NextResponse.json(
        { error: 'Invalid data', details: parsed.error.format() },
        { status: 400 }
      );
    }

    const { name, phone, email, service, message, source, page } = parsed.data as any;

    const gasUrl = process.env.NEXT_PUBLIC_GOOGLE_APPS_SCRIPT_URL;
    let gasSuccess = false;
    let leadId = 'ADL-' + Date.now(); // Fallback ID

    if (gasUrl) {
      try {
        const gasResponse = await fetch(gasUrl, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            name,
            phone,
            email,
            service,
            message,
            source: source || 'website',
            page: page || '/',
            submittedAt: new Date().toISOString()
          }),
        });

        if (gasResponse.ok) {
          const gasData = await gasResponse.json();
          if (gasData.success) {
            gasSuccess = true;
            if (gasData.leadId) leadId = gasData.leadId;
          }
        }
      } catch (err) {
        console.error('Failed to forward to GAS:', err);
      }
    }

    // Generate WhatsApp URL
    const whatsappMessage = encodeURIComponent(
      `📌 New Cleaning Service Enquiry\n\nLead ID: ${leadId}\nName: ${name}\nPhone: ${phone}\nEmail: ${email || 'N/A'}\nService: ${service}\n\nMessage:\n${message || 'N/A'}`
    );
    const whatsappNumber = "919942208901";
    const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${whatsappMessage}`;

    return NextResponse.json({ 
      success: true, 
      leadId,
      gasSuccess,
      whatsappUrl 
    }, { status: 201 });
  } catch (error) {
    console.error('Contact Error:', error);
    return NextResponse.json(
      { error: 'Internal Server Error' },
      { status: 500 }
    );
  }
}
