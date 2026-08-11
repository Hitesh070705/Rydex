import nodemailer from "nodemailer";

const transporter = nodemailer.createTransport({
  service: "gmail",

  auth: {
    user: process.env.EMAIL,
    pass: process.env.PASS,
  },

  tls: {
    rejectUnauthorized: false,
  },
});

export const sendMail = async (
  to: string,
  subject: string,
  html: string
) => {
  try {
    const info = await transporter.sendMail({
      from: `"RYDEX" <${process.env.EMAIL}>`,
      to,
      subject,
      html,
    });

    console.log("Email sent:", info.messageId);
    return info;
  } catch (error) {
    console.error("Email sending error:", error);
    throw error;
  }
};



// import nodemailer  from "nodemailer"
// const transporter=nodemailer.createTransport({
//     service:"gmail",
//     auth:{
//         user:process.env.EMAIL,
//         pass:process.env.PASS
//     }
// })

// export const sendMail=async (to:string,subject:string,html:string)=>{
// await transporter.sendMail({
//     from:`"RYDEX" <${process.env.EMAIL}>`,
//     to,
//     subject,
//     html
// })
// }