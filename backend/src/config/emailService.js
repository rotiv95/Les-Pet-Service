import nodemailer from 'nodemailer';

const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
        user: process.env.GMAIL_USER,
        pass: process.env.GMAIL_APP_PASSWORD,
    },
});

export const sendPasswordResetEmail = async (toEmail, resetLink) => {
    await transporter.sendMail({
        from: `"WePet4You" <${process.env.GMAIL_USER}>`,
        to: toEmail,
        subject: 'Recuperação de Palavra-Passe — WePet4You',
        html: `
            <div style="font-family: Arial, sans-serif; max-width: 500px; margin: auto;">
                <h2 style="color: #4B55E8;">Recuperar Palavra-Passe</h2>
                <p>Recebemos um pedido para redefinir a tua palavra-passe.</p>
                <p>Clica no botão abaixo para criar uma nova (válido por <strong>1 hora</strong>):</p>
                <a href="${resetLink}" style="display:inline-block;padding:12px 24px;background:#4B55E8;color:#fff;text-decoration:none;border-radius:6px;margin:16px 0;">
                    Redefinir Palavra-Passe
                </a>
                <p style="color:#888;font-size:12px;">Se não fizeste este pedido, ignora este email.</p>
            </div>
        `,
    });
};
