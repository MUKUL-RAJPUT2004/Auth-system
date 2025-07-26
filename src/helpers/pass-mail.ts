import nodemailer from 'nodemailer';
import User from '@/models/userModel.js';
import bcryptjs from 'bcryptjs';


export const sendEmail = async({email, emailType, userId}: any) =>{
try {
    const hashedToken = await bcryptjs.hash(userId.toString(), 10)

        if(emailType === "VERIFY"){
            await User.findByIdAndUpdate(userId,
            {
                verifyToken: hashedToken, verifyTokenExpiry: Date.now() + 3600000 // 1 hour
            }
        )
        }
        else if(emailType === "RESET_PASSWORD"){
            await User.findByIdAndUpdate(userId,
            {
                forgotPasswordToken: hashedToken, forgotPasswordExpiry: Date.now() + 3600000 // 1 hour
            }
        )
        }    

         var transport = nodemailer.createTransport({
                host: "sandbox.smtp.mailtrap.io",
                port: 2525,
                auth: {
                    user: "de409004e345dd",
                    pass: "d40c36eb123b4d"
                }
                });

        
         const mailOptions = {
            from: 'kodanta@gmail.com',
            to: email,
            subject: emailType === "RESET_PASSWORD" ? "Reset your password" : "Verify your account",
            html: `<p> Click <a href="${process.env.DOMAIN || 'http://localhost:3000'}/new-password?token=${hashedToken}">here</a> to ${emailType === "RESET_PASSWORD" ? "reset your password" : "verify your account"}.
            or copy paste this link in your browser. <br> ${process.env.DOMAIN || 'http://localhost:3000'}/new-password?token=${hashedToken} <br>
            </p>`

        }

        const mailresponse = await transport.sendMail(mailOptions);
        return mailresponse;

} catch (error: any) {
    throw new Error(error.message)
}
    
}