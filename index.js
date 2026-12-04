const nodemailer = require('nodemailer')

const transport = nodemailer.createTransport({
    host: 'smtp.ethereal.email',
    port: 587,
    secure: false,
    auth: {
        user: 'terry.tillman@ethereal.email',
        pass: '4wQxstgf7mJpn9kCT6'
    }

});

async function enviarEmail() {
    try {
        await transport.sendMail({
            from: "Teste envio de email com NodeJs <terry.tillman@ethereal.email>",
            to: 'gabrielfaria0905@gmail.com',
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