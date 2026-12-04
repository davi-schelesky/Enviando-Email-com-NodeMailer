const nodemailer = require('nodemailer')
const dotenv = require('dotenv').config()

const myEmail = process.env.myEmail;
const password = process.env.passwordMyEmail;
const destinatario = process.env.destinatario;

const transport = nodemailer.createTransport({
    host: 'smtp.gmail.com',
    port: 587,
    secure: false,
    auth: {
        user: `${myEmail}`,
        pass: `${password}`
    }

});

async function enviarEmail() {
    try {
        await transport.sendMail({
            from: `Teste envio de email com NodeJs <${myEmail}>`,
            to: `${destinatario}`,
            subject: 'Enviando email com NodeMailer',
            html: '<h1>Eai Gabriel suave?</h1><p>Esse mail foi enviado com NodeJs</p>',
            text: 'Eai Gabriel suave? Esse mail foi enviado com NodeJs'
        });
    
        console.log("Email enviado com sucesso!");
    
    } catch (error) {
        console.log("Deu ruim. Erro: ", error);
    }
}

enviarEmail();