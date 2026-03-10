const nodemailer = require('nodemailer');

const transporter = nodemailer.createTransport({

    host: "smtp.gmail.com",
    port: 465,
    secure: true,

    auth: {
        user: process.env.VERIFICATION_EMAIL,
        pass: process.env.VERIFICATION_EMAIL_PASS
    },

    connectionTimeout: 10000,
    greetingTimeout: 10000,
    socketTimeout: 10000

});

module.exports = async (toEmail, token) => {

    const verificationLink =
        `${process.env.FRONTEND_URL}/verify-email?token=${token}`;

    const mailOptions = {

        from: `"BusinessEmailSender" <${process.env.VERIFICATION_EMAIL}>`,
        to: toEmail,
        subject: 'Verify your email address',

        html: `
        <p>Please verify your email.</p>
        <p><a href="${verificationLink}">${verificationLink}</a></p>
        <p>This link expires in 15 minutes.</p>
        <p>If you didn't request this, ignore this email.</p>
        `

    };

    await transporter.sendMail(mailOptions);
};