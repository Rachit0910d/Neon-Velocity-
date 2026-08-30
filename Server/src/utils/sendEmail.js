import transporter from "../config/mail.js";

const sendEmail = async ({to, subject, html}) =>{
    try{
        const info = await transporter.sendMail({
            from : process.env.EMAIL_FROM,
            to,
            subject,
            html,
        });

        console.log("Email sent: ", info.messageId);

        return info;

    } catch(error){
        console.error("Email sending failed: ", error);
        throw error;
    }
}

export default sendEmail;