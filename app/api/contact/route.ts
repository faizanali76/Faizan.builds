const DEFAULT_RECIPIENT = "faizanalimu8@gmail.com";
// Resend's shared sender only delivers to the Resend account owner's address.
const DEFAULT_SENDER = "Portfolio <onboarding@resend.dev>";
const EMAIL_PATTERN = /^[^\s@<>,;]+@[^\s@<>,;]+\.[^\s@<>,;]+$/;

function field(value: unknown) {
  return typeof value === "string" ? value.trim() : "";
}

export async function POST(request: Request) {
  let payload: Record<string, unknown>;
  try {
    const parsed: unknown = await request.json();
    if (!parsed || typeof parsed !== "object") throw new Error("Not an object");
    payload = parsed as Record<string, unknown>;
  } catch {
    return Response.json({ error: "Invalid request." }, { status: 400 });
  }

  // Hidden field: people never fill it in, bots usually do.
  if (field(payload.website)) return Response.json({ ok: true });

  const name = field(payload.name).replace(/\s+/g, " ");
  const email = field(payload.email);
  const project = field(payload.project);

  if (
    !name ||
    name.length > 120 ||
    email.length > 254 ||
    !EMAIL_PATTERN.test(email) ||
    !project ||
    project.length > 5000
  ) {
    return Response.json(
      { error: "Please check your name, email, and message." },
      { status: 400 },
    );
  }

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    console.error("Contact form: RESEND_API_KEY is not set.");
    return Response.json({ error: "Email is unavailable." }, { status: 503 });
  }

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: process.env.CONTACT_FROM_EMAIL || DEFAULT_SENDER,
        to: [process.env.CONTACT_TO_EMAIL || DEFAULT_RECIPIENT],
        reply_to: email,
        subject: `Portfolio enquiry from ${name}`,
        text: `Name: ${name}\nEmail: ${email}\n\nProject:\n${project}`,
      }),
      signal: AbortSignal.timeout(10_000),
    });

    if (!response.ok) {
      console.error(
        `Contact form: Resend returned ${response.status}.`,
        await response.text(),
      );
      return Response.json({ error: "Email failed to send." }, { status: 502 });
    }
  } catch (error) {
    console.error("Contact form: could not reach Resend.", error);
    return Response.json({ error: "Email failed to send." }, { status: 502 });
  }

  return Response.json({ ok: true });
}
