import { SITE } from '@/lib/content';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_RE = /^\+[1-9]\d{6,14}$/;

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const str = (v: unknown, max: number) => (typeof v === 'string' ? v.trim().slice(0, max) : '');

/** Sends the contact form through Resend's REST API (key stays server-side). */
export async function POST(request: Request) {
    const apiKey = process.env.RESEND_API_KEY;
    if (!apiKey) return Response.json({ error: 'Email is not configured.' }, { status: 500 });

    let body: Record<string, unknown>;
    try {
        body = await request.json();
    } catch {
        return Response.json({ error: 'Invalid request.' }, { status: 400 });
    }

    // Honeypot: bots fill the hidden field; pretend success and drop it.
    if (str(body.website, 200)) return Response.json({ ok: true });

    const name = str(body.name, 256);
    const email = str(body.email, 256);
    const phone = str(body.phone, 20);
    const message = str(body.message, 5000);

    if (!name || !EMAIL_RE.test(email) || !message || (phone && !PHONE_RE.test(phone))) {
        return Response.json({ error: 'Please check the form and try again.' }, { status: 400 });
    }

    const res = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: { Authorization: `Bearer ${apiKey}`, 'Content-Type': 'application/json' },
        body: JSON.stringify({
            // RESEND_FROM must be on a domain verified in Resend; the default only delivers to the Resend account owner.
            from: process.env.RESEND_FROM || 'Portfolio <onboarding@resend.dev>',
            to: [process.env.CONTACT_TO || SITE.email],
            reply_to: email,
            subject: `Project inquiry from ${name}`,
            text: [`Name: ${name}`, `Email: ${email}`, ...(phone ? [`Phone: ${phone}`] : []), '', 'Inquiry:', message].join('\n'),
            html: `<p><b>Name:</b> ${esc(name)}<br><b>Email:</b> ${esc(email)}${phone ? `<br><b>Phone:</b> ${esc(phone)}` : ''}</p><p><b>Inquiry:</b></p><p>${esc(message).replace(/\n/g, '<br>')}</p>`,
        }),
    }).catch(() => null);

    if (!res || !res.ok) {
        console.error('[contact] Resend rejected the email:', res ? `${res.status} ${await res.text()}` : 'network error');
        return Response.json({ error: 'Could not send your message right now.' }, { status: 502 });
    }
    return Response.json({ ok: true });
}
