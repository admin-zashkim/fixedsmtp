const nodemailer = require('nodemailer');

async function validateAppPassword(email, appPassword) {

    const transporter = nodemailer.createTransport({
        host: "smtp.gmail.com",
        port: 465,
        secure: true,
        auth: {
            user: email,
            pass: appPassword
        },
        connectionTimeout: 10000,
        greetingTimeout: 10000,
        socketTimeout: 10000
    });

    try {

        await Promise.race([
            transporter.verify(),
            new Promise((_, reject) =>
                setTimeout(() => reject(new Error('timeout')), 8000)
            )
        ]);

        return true;

    } catch {

        return false;

    }
}

module.exports = { validateAppPassword };