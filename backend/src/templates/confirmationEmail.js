export function renderConfirmationEmail({ fullName, bookingReference, phone, preferredTime, fitnessGoal }) {
  return `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <title>Your Free Session Pass to Gary Fitness</title>
  <style>
    body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; background-color: #060608; color: #F6F6F2; margin: 0; padding: 20px; }
    .container { max-width: 600px; margin: 0 auto; background-color: #101014; border: 1px solid #27272a; border-top: 4px solid #D4D4D8; padding: 32px; }
    .header { text-align: center; margin-bottom: 24px; }
    .brand { font-size: 28px; font-weight: 900; letter-spacing: 2px; color: #F6F6F2; }
    .brand-accent { color: #D4D4D8; }
    .tagline { color: #9898A4; font-size: 11px; text-transform: uppercase; letter-spacing: 2px; margin-top: 4px; }
    .pass-box { background-color: #16161b; border: 1px solid #3f3f46; padding: 20px; margin: 24px 0; text-align: center; }
    .ref-label { font-size: 11px; color: #D4D4D8; text-transform: uppercase; letter-spacing: 1.5px; font-family: monospace; }
    .ref-code { font-size: 24px; font-weight: 900; color: #F6F6F2; font-family: monospace; letter-spacing: 2px; margin: 8px 0; }
    .details { font-size: 13px; color: #D4D4D8; line-height: 1.6; margin: 20px 0; }
    .detail-item { margin-bottom: 8px; }
    .detail-label { color: #9898A4; text-transform: uppercase; font-size: 11px; font-weight: bold; }
    .next-steps { background-color: #0c0c0f; border-left: 3px solid #D4D4D8; padding: 16px; margin: 24px 0; font-size: 13px; color: #A1A1AA; }
    .checklist { list-style: none; padding-left: 0; margin-top: 8px; }
    .checklist li { margin-bottom: 6px; padding-left: 18px; position: relative; }
    .checklist li::before { content: "✓"; position: absolute; left: 0; color: #D4D4D8; font-weight: bold; }
    .location-card { background-color: #16161b; padding: 16px; font-size: 12px; color: #9898A4; margin-top: 24px; border-top: 1px solid #27272a; }
    .footer { text-align: center; font-size: 11px; color: #71717A; margin-top: 32px; }
  </style>
</head>
<body>
  <div class="container">
    <div class="header">
      <div class="brand">GARY <span class="brand-accent">FITNESS</span></div>
      <div class="tagline">BUILT DIFFERENT • TRAIN WITH GARY</div>
    </div>

    <p style="font-size: 16px; color: #F6F6F2;">Hi <strong>${fullName}</strong>,</p>
    <p style="font-size: 14px; color: #A1A1AA; line-height: 1.6;">
      Welcome to Gary Fitness. Your application for a complimentary <strong>Free Trial Session Pass</strong> has been successfully received.
    </p>

    <div class="pass-box">
      <div class="ref-label">DIGITAL PASS REFERENCE</div>
      <div class="ref-code">${bookingReference}</div>
      <div style="font-size: 11px; color: #9898A4;">Please show this pass ID upon arrival at the club</div>
    </div>

    <div class="details">
      <div class="detail-item"><span class="detail-label">Registered Mobile:</span> +91 ${phone}</div>
      <div class="detail-item"><span class="detail-label">Preferred Time Slot:</span> ${preferredTime.toUpperCase()}</div>
      <div class="detail-item"><span class="detail-label">Primary Goal:</span> ${fitnessGoal.replace('-', ' ').toUpperCase()}</div>
    </div>

    <div class="next-steps">
      <strong style="color: #F6F6F2; text-transform: uppercase; font-size: 12px;">What Happens Next:</strong>
      <p style="margin: 6px 0 12px 0;">Our head performance coach will contact you directly to confirm your exact training schedule.</p>
      <strong style="color: #F6F6F2; text-transform: uppercase; font-size: 12px;">What To Bring on Day 1:</strong>
      <ul class="checklist">
        <li>Clean change of athletic sports shoes (mandatory for turf and lifting platform hygiene)</li>
        <li>Personal workout towel</li>
        <li>This digital pass / confirmation reference code</li>
      </ul>
    </div>

    <div class="location-card">
      <strong style="color: #F6F6F2;">OPERATING HOURS:</strong><br>
      Mon – Sat: 5:30 AM – 10:30 PM &nbsp;|&nbsp; Sun: 7:00 AM – 12:00 PM
    </div>

    <div class="footer">
      © ${new Date().getFullYear()} GARY FITNESS. All rights reserved.
    </div>
  </div>
</body>
</html>
`;
}
