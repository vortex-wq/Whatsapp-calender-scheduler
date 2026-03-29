# WhatsApp to Google Calendar Scheduler

This application allows you to schedule tasks in Google Calendar by sending messages via WhatsApp.

## Setup

### 1. Twilio Setup
- Sign up for a Twilio account.
- Get your Account SID and Auth Token from the Twilio Console.
- Use the WhatsApp sandbox or set up WhatsApp Business API.
- Note the WhatsApp number (e.g., whatsapp:+14155238886 for sandbox).

### 2. Google Calendar Setup
- Create a Google Cloud Project.
- Enable the Google Calendar API.
- Create a Service Account and download the JSON key file.
- Create or use an existing Google Calendar.
- Share the calendar with the service account email (Editor access).
- Note the calendar ID (usually your email or a custom ID).

### 3. Environment Variables
Update the `.env` file with your credentials:
- `TWILIO_ACCOUNT_SID`: Your Twilio Account SID
- `TWILIO_AUTH_TOKEN`: Your Twilio Auth Token
- `TWILIO_WHATSAPP_NUMBER`: Your Twilio WhatsApp number
- `GOOGLE_CALENDAR_ID`: Your Google Calendar ID
- `GOOGLE_SERVICE_ACCOUNT_EMAIL`: Service account email from the JSON key
- `GOOGLE_PRIVATE_KEY`: The private key from the JSON key (keep the quotes and \n)

### 4. Install Dependencies
```bash
npm install
```

### 5. Run the Application
```bash
npm start
```

For local development, use ngrok to expose port 3000:
```bash
npx ngrok http 3000
```
Set the webhook URL in Twilio to `https://your-ngrok-url.ngrok.io/whatsapp`.

## Usage
Send a WhatsApp message in the format:
```
Schedule [task] on YYYY-MM-DD at HH:MM - [description]
```
Example:
```
Schedule Meeting on 2023-10-01 at 10:00 - Discuss project
```

The app will create an event in your Google Calendar and reply with confirmation.