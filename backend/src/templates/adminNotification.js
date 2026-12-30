export function renderAdminNotificationEmail({ fullName, phone, email, preferredTime, fitnessGoal, experienceLevel, bookingReference }) {
  return `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <title>New Lead: Free Trial Session Application</title>
</head>
<body style="font-family: sans-serif; background-color: #060608; color: #F6F6F2; padding: 20px;">
  <div style="max-width: 600px; margin: 0 auto; background-color: #101014; border: 1px solid #27272a; border-top: 4px solid #D4D4D8; padding: 24px;">
    <h2 style="color: #D4D4D8; margin-top: 0;">NEW LEAD APPLICATION RECEIVED</h2>
    <p>A new member prospect has applied for a Free Trial Session at Gary Fitness:</p>
    <ul>
      <li><strong>Full Name:</strong> ${fullName}</li>
      <li><strong>Mobile:</strong> +91 ${phone}</li>
      <li><strong>Email:</strong> ${email || 'Not provided'}</li>
      <li><strong>Time Slot:</strong> ${preferredTime}</li>
      <li><strong>Goal:</strong> ${fitnessGoal}</li>
      <li><strong>Experience:</strong> ${experienceLevel}</li>
      <li><strong>Reference ID:</strong> <code>${bookingReference}</code></li>
    </ul>
    <p>Log into the <a href="https://garyfitness.vercel.app/admin/leads" style="color: #D4D4D8;">Gary Fitness Admin Dashboard</a> to update lead status and assign coach notes.</p>
  </div>
</body>
</html>
`;
}
