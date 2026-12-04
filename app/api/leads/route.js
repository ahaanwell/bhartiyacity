import nodemailer from "nodemailer";

function cleanText(value, maxLength) {
  if (typeof value !== "string") return "";
  return value.replace(/[\u0000-\u001f\u007f]/g, " ").trim().slice(0, maxLength);
}

function escapeHtml(value) {
  return value.replace(/[&<>"']/g, (character) => {
    const entities = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;",
    };
    return entities[character];
  });
}

export async function POST(request) {
  let body;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "Invalid request body." }, { status: 400 });
  }

  if (!body || typeof body !== "object" || Array.isArray(body)) {
    return Response.json({ error: "Invalid request body." }, { status: 400 });
  }

  const name = cleanText(body.name, 120);
  const email = cleanText(body.email, 254);
  const countryCode = cleanText(body.countryCode, 5);
  const number = typeof body.number === "string"
    ? body.number.replace(/\D/g, "").slice(0, 15)
    : "";
  const interest = cleanText(body.interest, 160);

  if (
    !name ||
    !/^\+\d{1,4}$/.test(countryCode) ||
    !/^\d{5,15}$/.test(number) ||
    (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
  ) {
    return Response.json({ error: "Please provide valid lead details." }, { status: 400 });
  }

  const host = process.env.SMTP_HOST;
  const port = Number(process.env.SMTP_PORT);
  const user = process.env.SMTP_USER;
  const password = process.env.SMTP_PASS;
  const recipient = process.env.SMTP_TO_EMAIL;

  if (
    !host ||
    !Number.isInteger(port) ||
    port < 1 ||
    port > 65535 ||
    !user ||
    !password ||
    !recipient
  ) {
    console.error("SMTP lead delivery is not configured correctly.");
    return Response.json({ error: "Email delivery is not configured." }, { status: 500 });
  }

  const transporter = nodemailer.createTransport({
    host,
    port,
    secure: port === 465,
    auth: { user, pass: password },
  });
  const phone = `${countryCode}${number}`;
  const safeName = escapeHtml(name);
  const safeEmail = escapeHtml(email || "Not provided");
  const safePhone = escapeHtml(phone);
  const safeInterest = escapeHtml(interest || "General project enquiry");
  const emailHtml = `<!doctype html>
<html lang="en">
  <body style="margin:0;padding:24px;background:#f3f5f7;font-family:Arial,Helvetica,sans-serif;color:#252a31;">
    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:640px;margin:0 auto;background:#ffffff;border:1px solid #e4e8ed;border-radius:12px;overflow:hidden;">
      <tr>
        <td style="padding:24px 30px;background:#202326;border-bottom:4px solid #c72f37;">
          <p style="margin:0;color:#e35a62;font-size:12px;font-weight:bold;letter-spacing:2px;">BHARTIYA CITY</p>
          <h1 style="margin:10px 0 0;color:#ffffff;font-size:22px;line-height:1.3;">New website enquiry</h1>
          <p style="margin:7px 0 0;color:#d4d7da;font-size:14px;">Nikoo Homes lead notification</p>
        </td>
      </tr>
      <tr>
        <td style="padding:28px 30px 12px;">
          <p style="margin:0 0 6px;color:#727983;font-size:13px;">A prospective customer has submitted an enquiry.</p>
          <h2 style="margin:0;color:#202326;font-size:21px;">${safeName}</h2>
        </td>
      </tr>
      <tr>
        <td style="padding:12px 30px 24px;">
          <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="border-collapse:collapse;">
            <tr>
              <td style="padding:13px 10px 13px 0;border-bottom:1px solid #e9ecef;color:#727983;font-size:14px;width:150px;">Phone</td>
              <td style="padding:13px 0;border-bottom:1px solid #e9ecef;font-size:14px;font-weight:bold;"><a href="tel:${safePhone}" style="color:#b72a35;text-decoration:none;">${safePhone}</a></td>
            </tr>
            <tr>
              <td style="padding:13px 10px 13px 0;border-bottom:1px solid #e9ecef;color:#727983;font-size:14px;">Email</td>
              <td style="padding:13px 0;border-bottom:1px solid #e9ecef;font-size:14px;">${email ? `<a href="mailto:${safeEmail}" style="color:#b72a35;text-decoration:none;">${safeEmail}</a>` : safeEmail}</td>
            </tr>
            <tr>
              <td style="padding:13px 10px 13px 0;color:#727983;font-size:14px;vertical-align:top;">Interested in</td>
              <td style="padding:13px 0;color:#252a31;font-size:14px;">${safeInterest}</td>
            </tr>
          </table>
          <p style="margin:24px 0 0;">
            <a href="tel:${safePhone}" style="display:inline-block;padding:12px 20px;border-radius:6px;background:#c72f37;color:#ffffff;font-size:14px;font-weight:bold;text-decoration:none;">Call this lead</a>
          </p>
        </td>
      </tr>
      <tr>
        <td style="padding:16px 30px;background:#f7f8fa;color:#858b94;font-size:12px;line-height:1.5;">
          This notification was sent from the Bhartiya City website enquiry form.
        </td>
      </tr>
    </table>
  </body>
</html>`;

  try {
    await transporter.sendMail({
      from: { name: "Bhartiya City Website", address: user },
      to: recipient,
      replyTo: email || undefined,
      subject: "New Website Lead | Bhartiya City",
      text: [
        "NEW WEBSITE ENQUIRY — BHARTIYA CITY",
        "",
        `Name: ${name}`,
        `Phone: ${phone}`,
        `Email: ${email || "Not provided"}`,
        `Interested in: ${interest || "General project enquiry"}`,
        "",
        "This notification was sent from the Bhartiya City website enquiry form.",
      ].join("\n"),
      html: emailHtml,
    });

    return Response.json({ success: true });
  } catch (error) {
    console.error("Failed to deliver website lead email:", error);
    return Response.json({ error: "Could not deliver the lead email." }, { status: 500 });
  }
}
