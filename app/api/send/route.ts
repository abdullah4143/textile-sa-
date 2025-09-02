import { NextRequest, NextResponse } from 'next/server'
import nodemailer from 'nodemailer'

// Create reusable transporter object using the default SMTP transport
const createTransporter = () => {
  return nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: parseInt(process.env.SMTP_PORT || '587'),
    secure: process.env.SMTP_PORT === '465', // true for 465, false for other ports
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS,
    },
  })
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    
    // Validate required fields
    if (!body.name || !body.email || !body.message) {
      return NextResponse.json(
        { 
          success: false, 
          message: 'Name, email, and message are required fields.' 
        },
        { status: 400 }
      )
    }

    // Create transporter
    const transporter = createTransporter()

    // Verify connection configuration
    try {
      await transporter.verify()
    } catch (error) {
      console.error('SMTP configuration error:', error)
      return NextResponse.json(
        { 
          success: false, 
          message: 'Email service is currently unavailable. Please try again later.' 
        },
        { status: 500 }
      )
    }

    // Prepare email content
    const emailContent = {
      from: process.env.SMTP_FROM,
      to: process.env.CONTACT_EMAIL,
      subject: `New Contact Form Submission from ${body.name}`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <h2 style="color: #1B365D; border-bottom: 2px solid #E67E22; padding-bottom: 10px;">
            New Contact Form Submission
          </h2>
          
          <div style="background-color: #f9f9f9; padding: 20px; border-radius: 8px; margin: 20px 0;">
            <table style="width: 100%; border-collapse: collapse;">
              <tr style="border-bottom: 1px solid #ddd;">
                <td style="padding: 10px; font-weight: bold; color: #1B365D; width: 120px;">Name:</td>
                <td style="padding: 10px;">${body.name}</td>
              </tr>
              <tr style="border-bottom: 1px solid #ddd;">
                <td style="padding: 10px; font-weight: bold; color: #1B365D;">Email:</td>
                <td style="padding: 10px;"><a href="mailto:${body.email}" style="color: #E67E22;">${body.email}</a></td>
              </tr>
              ${body.phone ? `
              <tr style="border-bottom: 1px solid #ddd;">
                <td style="padding: 10px; font-weight: bold; color: #1B365D;">Phone:</td>
                <td style="padding: 10px;">${body.phone}</td>
              </tr>
              ` : ''}
              ${body.company ? `
              <tr style="border-bottom: 1px solid #ddd;">
                <td style="padding: 10px; font-weight: bold; color: #1B365D;">Company:</td>
                <td style="padding: 10px;">${body.company}</td>
              </tr>
              ` : ''}
              ${body.subject ? `
              <tr style="border-bottom: 1px solid #ddd;">
                <td style="padding: 10px; font-weight: bold; color: #1B365D;">Subject:</td>
                <td style="padding: 10px;">${body.subject}</td>
              </tr>
              ` : ''}
              ${body.productInterest ? `
              <tr style="border-bottom: 1px solid #ddd;">
                <td style="padding: 10px; font-weight: bold; color: #1B365D;">Product Interest:</td>
                <td style="padding: 10px;">${body.productInterest}</td>
              </tr>
              ` : ''}
            </table>
          </div>
          
          <div style="margin: 20px 0;">
            <h3 style="color: #1B365D; margin-bottom: 10px;">Message:</h3>
            <div style="background-color: #f9f9f9; padding: 15px; border-left: 4px solid #E67E22; border-radius: 4px;">
              ${body.message.replace(/\n/g, '<br>')}
            </div>
          </div>
          
          <div style="margin-top: 30px; padding: 15px; background-color: #1B365D; color: white; border-radius: 8px; text-align: center;">
            <p style="margin: 0; font-size: 14px;">
              This message was sent from the contact form on 
              <strong>Textiles S.A</strong> website
            </p>
            <p style="margin: 5px 0 0 0; font-size: 12px; opacity: 0.8;">
              Sent at: ${new Date().toLocaleString()}
            </p>
          </div>
        </div>
      `,
      text: `
New Contact Form Submission from Textiles S.A

Name: ${body.name}
Email: ${body.email}
${body.phone ? `Phone: ${body.phone}` : ''}
${body.company ? `Company: ${body.company}` : ''}
${body.subject ? `Subject: ${body.subject}` : ''}
${body.productInterest ? `Product Interest: ${body.productInterest}` : ''}

Message:
${body.message}

Sent at: ${new Date().toLocaleString()}
      `.trim()
    }

    // Send email
    await transporter.sendMail(emailContent)
    
    // Log successful submission (for debugging)
    console.log('Email sent successfully:', {
      from: body.email,
      name: body.name,
      timestamp: new Date().toISOString()
    })

    // Return success response
    return NextResponse.json(
      { 
        success: true, 
        message: 'Your message has been sent successfully! We will get back to you within 24 hours.' 
      },
      { status: 200 }
    )

  } catch (error) {
    console.error('Email sending error:', error)
    
    return NextResponse.json(
      { 
        success: false, 
        message: 'There was an error sending your message. Please try again or contact us directly.' 
      },
      { status: 500 }
    )
  }
}