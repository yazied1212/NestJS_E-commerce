import * as nodemailer from "nodemailer"

export const sendEmail = async (sendMailOptions:nodemailer.SendMailOptions) => {
  const transporter = nodemailer.createTransport({
    host: "smtp.gmail.com",
    port: 587,
    secure: false, // true for port 465, false for other ports
    auth: {
      user: process.env.email,
      pass: process.env.pass,
    },
  });

  // send mail with defined transport object
  const info = await transporter.sendMail(sendMailOptions);

  if (info.rejected.length > 0) {
    return false;
  }
  return true;
};
