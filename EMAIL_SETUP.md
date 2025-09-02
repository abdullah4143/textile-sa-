# Email Configuration Setup

This guide explains how to set up email functionality for the contact forms using NodeMailer.

## Required Environment Variables

Create a `.env.local` file in the root directory with the following variables:

```env
# Email Configuration for NodeMailer
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your-email@gmail.com
SMTP_PASS=your-app-password
SMTP_FROM=your-email@gmail.com
CONTACT_EMAIL=info@textilespakilistan.com
```

## Email Provider Setup

### Gmail Configuration

1. **Enable 2-Factor Authentication** on your Gmail account
2. **Generate App Password**:
   - Go to Google Account settings
   - Security > 2-Step Verification > App passwords
   - Generate a new app password for "Mail"
   - Use this 16-character password as `SMTP_PASS`

### Outlook/Hotmail Configuration

```env
SMTP_HOST=smtp-mail.outlook.com
SMTP_PORT=587
SMTP_USER=your-email@outlook.com
SMTP_PASS=your-password
```

### SendGrid Configuration

```env
SMTP_HOST=smtp.sendgrid.net
SMTP_PORT=587
SMTP_USER=apikey
SMTP_PASS=your-sendgrid-api-key
```

## Form Endpoints

The application has one API endpoint that handles all form submissions:

- **POST** `/api/send` - Handles contact form submissions

## Form Fields Supported

The API accepts the following fields:
- `name` (required)
- `email` (required)
- `message` (required)
- `phone` (optional)
- `company` (optional)
- `subject` (optional)
- `productInterest` (optional)

## Email Template

The system sends formatted HTML emails with:
- Company branding (Textiles S.A colors)
- All form field data in a clean table layout
- Responsive design
- Plain text fallback

## Testing

1. Fill in your email credentials in `.env.local`
2. Start the development server: `npm run dev`
3. Navigate to the contact form or homepage
4. Submit a test message
5. Check your configured `CONTACT_EMAIL` for the message

## Security Notes

- Never commit `.env.local` to version control
- Use app passwords instead of your main email password
- Consider using a dedicated email service like SendGrid for production
- The current setup is suitable for development and small-scale production

## Troubleshooting

### Common Issues

1. **"Email service unavailable"** - Check SMTP credentials
2. **"Network error"** - Verify internet connection and SMTP host
3. **"Authentication failed"** - Ensure app password is correct for Gmail

### Debug Mode

Check the browser console and server logs for detailed error messages when submissions fail.
