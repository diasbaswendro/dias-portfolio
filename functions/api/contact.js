/**
 * Cloudflare Pages Function: POST /api/contact
 * Validates quick message submissions. Optionally forwards via Resend if
 * RESEND_API_KEY & CONTACT_TO_EMAIL secrets are configured in Cloudflare Pages.
 * Otherwise signals the frontend to fall back cleanly to mailto:.
 */
export async function onRequestPost({ request, env }) {
  let body;
  try {
    body = await request.json();
  } catch {
    return json({ ok: false, error: "Invalid JSON payload" }, 400);
  }

  const name = String(body.name || "").trim().slice(0, 120);
  const email = String(body.email || "").trim().slice(0, 160);
  const subject = String(body.subject || "Portfolio Inquiry").trim().slice(0, 180);
  const message = String(body.message || "").trim().slice(0, 3000);

  if (!message) {
    return json({ ok: false, error: "Message is required" }, 400);
  }

  // Optional Resend email integration via Cloudflare Pages Secrets
  if (env.RESEND_API_KEY && env.CONTACT_TO_EMAIL) {
    try {
      const resp = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          "Authorization": `Bearer ${env.RESEND_API_KEY}`,
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          from: env.CONTACT_FROM_EMAIL || "Portfolio <onboarding@resend.dev>",
          to: [env.CONTACT_TO_EMAIL],
          reply_to: email || undefined,
          subject: `[Portfolio] ${subject}`,
          text: `From: ${name || "Anonymous"}\nEmail: ${email || "-"}\n\n${message}`
        })
      });
      if (resp.ok) {
        return json({ ok: true, mode: "cloudflare-email" }, 201);
      }
    } catch {
      // Fall through to client mailto fallback
    }
  }

  // Graceful fallback tells browser to launch prefilled mailto: draft
  return json({ ok: false, fallback: "mailto", reason: "Email relay not configured on edge." }, 503);
}

function json(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { "Content-Type": "application/json; charset=utf-8" }
  });
}