import { NextResponse } from 'next/server';
import nodemailer from 'nodemailer';

export async function POST(request) {
  try {
    const data = await request.json();
    console.log('Received contact form submission:', data);

    const { name, email, subject, message } = data;

    // IMPORTANT: To make this work, you must create a .env.local file in your project root
    // with your Gmail and a generated App Password:
    // EMAIL_USER=ugaleshraddha9@gmail.com
    // EMAIL_PASS=your_16_character_app_password
    const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: process.env.EMAIL_USER || 'ugaleshraddha9@gmail.com',
        pass: process.env.EMAIL_PASS || '', 
      },
    });

    const mailOptions = {
      from: process.env.EMAIL_USER || 'ugaleshraddha9@gmail.com',
      to: 'ugaleshraddha9@gmail.com',
      subject: `Portfolio Contact: ${subject}`,
      text: `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`,
      html: `
        <h3>New Contact Form Submission</h3>
        <p><strong>Name:</strong> ${name}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Subject:</strong> ${subject}</p>
        <p><strong>Message:</strong></p>
        <p>${message.replace(/\n/g, '<br>')}</p>
      `,
    };

    // Send the email
    await transporter.sendMail(mailOptions);

    return NextResponse.json({ success: true, message: 'Message sent successfully.' }, { status: 200 });
  } catch (error) {
    console.error('Error handling contact form:', error);
    return NextResponse.json({ success: false, message: 'Internal Server Error' }, { status: 500 });
  }
}
