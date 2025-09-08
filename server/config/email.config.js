const transporter = require('nodemailer').createTransport({
    host: process.env.EMAIL_HOST,
    port: process.env.EMAIL_PORT,
    secure: false, // true for 465, false for other ports
    auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS
    }
});

const sendEmail = async()=>{
    try {
        const info = await transporter.sendMail({
            from: "Blog Admin",
            to: EMAIL_HOST,
            subject: "Welcome to our blog",
            text: "Thank you for joining our blog. We hope you enjoy your stay",
            html: "<b>Thank you for joining our blog.</b>"
        });
        console.log("Email sent:" + info.response);
    } catch (error) {
        console.log("Error sending email:", error)
    }
}
sendEmail();
module.exports = transporter;