import nodemailer from "nodemailer";

const transporter = nodemailer.createTransport({
    host: "smtp.gmail.com",
    port: 465,
    secure: true,
    auth: {
        user: process.env.OTPEMAIL as string,
        pass: process.env.OTPSENDPASS as string,
    },
});

export default transporter;