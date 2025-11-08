const nodemailer = require('nodemailer');

// Create transporter
const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS
  }
});

// Send MH-ID to user after signup
const sendMhIdEmail = async (email, name, mhId) => {
  const mailOptions = {
    from: process.env.EMAIL_USER,
    to: email,
    subject: '🎉 Welcome to Mahotsav 2026 - Your MH-ID',
    html: `
      <!DOCTYPE html>
      <html>
      <head>
        <style>
          body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
          .container { max-width: 600px; margin: 0 auto; padding: 20px; }
          .header { background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; padding: 30px; text-align: center; border-radius: 10px 10px 0 0; }
          .content { background: #f9f9f9; padding: 30px; border-radius: 0 0 10px 10px; }
          .mh-id-box { background: white; border: 3px solid #667eea; padding: 20px; margin: 20px 0; text-align: center; border-radius: 10px; }
          .mh-id { font-size: 32px; font-weight: bold; color: #667eea; letter-spacing: 2px; }
          .button { display: inline-block; background: #667eea; color: white; padding: 12px 30px; text-decoration: none; border-radius: 5px; margin-top: 20px; }
          .footer { text-align: center; margin-top: 20px; color: #666; font-size: 12px; }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="header">
            <h1>🎊 Welcome to Mahotsav 2026! 🎊</h1>
          </div>
          <div class="content">
            <h2>Hello ${name}! 👋</h2>
            <p>Thank you for signing up for Mahotsav 2026 - The Grand Cultural Fest!</p>
            
            <div class="mh-id-box">
              <p style="margin: 0; font-size: 14px; color: #666;">Your Unique Mahotsav ID</p>
              <div class="mh-id">${mhId}</div>
              <p style="margin: 10px 0 0 0; font-size: 12px; color: #999;">Keep this ID safe for all registrations</p>
            </div>
            
            <p><strong>What's Next?</strong></p>
            <ul>
              <li>Use this MH-ID to register for events</li>
              <li>Login to your dashboard to view registrations</li>
              <li>Wait for admin approval after registration</li>
              <li>Check your email for payment confirmation</li>
            </ul>
            
            <p style="margin-top: 20px;">
              <a href="${process.env.FRONTEND_URL}/login" class="button">Login to Dashboard</a>
            </p>
            
            <p style="margin-top: 30px; color: #666; font-size: 14px;">
              <strong>Important:</strong> Please save this MH-ID. You'll need it for all event registrations.
            </p>
          </div>
          <div class="footer">
            <p>© 2026 Mahotsav Cultural Fest. All rights reserved.</p>
            <p>This is an automated email. Please do not reply.</p>
          </div>
        </div>
      </body>
      </html>
    `
  };

  try {
    await transporter.sendMail(mailOptions);
    console.log(`✅ MH-ID email sent to ${email}`);
    return { success: true };
  } catch (error) {
    console.error('❌ Email sending failed:', error);
    return { success: false, error: error.message };
  }
};

// Send registration confirmation to user
const sendRegistrationConfirmation = async (email, name, events, fee, mhId) => {
  const mailOptions = {
    from: process.env.EMAIL_USER,
    to: email,
    subject: '✅ Event Registration Pending - Mahotsav 2026',
    html: `
      <!DOCTYPE html>
      <html>
      <head>
        <style>
          body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
          .container { max-width: 600px; margin: 0 auto; padding: 20px; }
          .header { background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; padding: 30px; text-align: center; border-radius: 10px 10px 0 0; }
          .content { background: #f9f9f9; padding: 30px; border-radius: 0 0 10px 10px; }
          .event-box { background: white; padding: 15px; margin: 10px 0; border-left: 4px solid #667eea; border-radius: 5px; }
          .fee-box { background: #fff3cd; border: 2px solid #ffc107; padding: 20px; text-align: center; border-radius: 10px; margin: 20px 0; }
          .status { display: inline-block; background: #ffc107; color: #000; padding: 5px 15px; border-radius: 20px; font-weight: bold; }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="header">
            <h1>🎯 Registration Submitted!</h1>
          </div>
          <div class="content">
            <h2>Hello ${name}! 👋</h2>
            <p>Your event registration has been submitted successfully and is now <span class="status">⏳ PENDING APPROVAL</span></p>
            
            <p><strong>MH-ID:</strong> ${mhId}</p>
            
            <h3>📋 Registered Events:</h3>
            ${events.map(event => `<div class="event-box">✨ ${event}</div>`).join('')}
            
            <div class="fee-box">
              <h3 style="margin: 0;">Total Registration Fee</h3>
              <p style="font-size: 36px; font-weight: bold; margin: 10px 0; color: #667eea;">₹${fee}</p>
            </div>
            
            <p><strong>⏰ What Happens Next?</strong></p>
            <ol>
              <li>Admin will review your registration</li>
              <li>You'll receive approval notification via email</li>
              <li>After approval, proceed with payment</li>
              <li>Payment confirmation will be sent to you</li>
            </ol>
            
            <p style="margin-top: 20px; padding: 15px; background: #e3f2fd; border-radius: 5px;">
              💡 <strong>Tip:</strong> Keep checking your email for updates on your registration status.
            </p>
          </div>
        </div>
      </body>
      </html>
    `
  };

  try {
    await transporter.sendMail(mailOptions);
    console.log(`✅ Registration confirmation sent to ${email}`);
    return { success: true };
  } catch (error) {
    console.error('❌ Email sending failed:', error);
    return { success: false, error: error.message };
  }
};

// Send payment approval notification
const sendPaymentApprovalEmail = async (email, name, events, fee, mhId) => {
  const mailOptions = {
    from: process.env.EMAIL_USER,
    to: email,
    subject: '✅ Registration Approved - Payment Confirmed - Mahotsav 2026',
    html: `
      <!DOCTYPE html>
      <html>
      <head>
        <style>
          body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
          .container { max-width: 600px; margin: 0 auto; padding: 20px; }
          .header { background: linear-gradient(135deg, #10b981 0%, #059669 100%); color: white; padding: 30px; text-align: center; border-radius: 10px 10px 0 0; }
          .content { background: #f9f9f9; padding: 30px; border-radius: 0 0 10px 10px; }
          .success-box { background: #d1fae5; border: 2px solid #10b981; padding: 20px; text-align: center; border-radius: 10px; margin: 20px 0; }
          .event-box { background: white; padding: 15px; margin: 10px 0; border-left: 4px solid #10b981; border-radius: 5px; }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="header">
            <h1>🎉 Registration Approved!</h1>
          </div>
          <div class="content">
            <h2>Congratulations ${name}! 🎊</h2>
            
            <div class="success-box">
              <h3 style="margin: 0; color: #059669;">✅ Payment Confirmed</h3>
              <p style="font-size: 24px; font-weight: bold; margin: 10px 0;">₹${fee}</p>
              <p style="margin: 0; font-size: 14px;">MH-ID: ${mhId}</p>
            </div>
            
            <p>Your registration has been approved and payment has been confirmed by our admin team.</p>
            
            <h3>🎯 Your Registered Events:</h3>
            ${events.map(event => `<div class="event-box">✨ ${event}</div>`).join('')}
            
            <p><strong>🎪 Next Steps:</strong></p>
            <ul>
              <li>Mark your calendar for the event dates</li>
              <li>Arrive 30 minutes before your event time</li>
              <li>Bring your MH-ID for verification</li>
              <li>Check event schedule on our website</li>
            </ul>
            
            <p style="margin-top: 30px; padding: 20px; background: #fef3c7; border-radius: 10px; text-align: center;">
              <strong>🎊 See you at Mahotsav 2026! 🎊</strong>
            </p>
          </div>
        </div>
      </body>
      </html>
    `
  };

  try {
    await transporter.sendMail(mailOptions);
    console.log(`✅ Payment approval email sent to ${email}`);
    return { success: true };
  } catch (error) {
    console.error('❌ Email sending failed:', error);
    return { success: false, error: error.message };
  }
};

module.exports = {
  sendMhIdEmail,
  sendRegistrationConfirmation,
  sendPaymentApprovalEmail
};
