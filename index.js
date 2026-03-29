const express = require('express');
const bodyParser = require('body-parser');
require('dotenv').config();
const twilio = require('twilio');
const { google } = require('googleapis');

const app = express();
app.use(bodyParser.urlencoded({ extended: false }));
app.use(bodyParser.json());

// Twilio client
const twilioClient = twilio(process.env.TWILIO_ACCOUNT_SID, process.env.TWILIO_AUTH_TOKEN);

// Google Calendar auth
const auth = new google.auth.GoogleAuth({
  credentials: {
    client_email: process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL,
    private_key: process.env.GOOGLE_PRIVATE_KEY.replace(/\\n/g, '\n'),
  },
  scopes: ['https://www.googleapis.com/auth/calendar'],
});

const calendar = google.calendar({ version: 'v3', auth });

// Webhook for WhatsApp
app.post('/whatsapp', async (req, res) => {
  const message = req.body.Body;
  const from = req.body.From;

  // Parse message, e.g., "Schedule Meeting on 2023-10-01 at 10:00 - Discuss project"
  const regex = /Schedule (.+) on (\d{4}-\d{2}-\d{2}) at (\d{2}:\d{2}) - (.+)/i;
  const match = message.match(regex);

  if (match) {
    const task = match[1].trim();
    const date = match[2];
    const time = match[3];
    const desc = match[4].trim();

    const start = new Date(`${date}T${time}:00`);
    const end = new Date(start.getTime() + 60 * 60 * 1000); // Assume 1 hour duration

    try {
      await calendar.events.insert({
        calendarId: process.env.GOOGLE_CALENDAR_ID,
        resource: {
          summary: task,
          description: desc,
          start: { dateTime: start.toISOString() },
          end: { dateTime: end.toISOString() },
        },
      });

      await twilioClient.messages.create({
        body: 'Task scheduled successfully.',
        from: process.env.TWILIO_WHATSAPP_NUMBER,
        to: from,
      });
    } catch (error) {
      console.error(error);
      await twilioClient.messages.create({
        body: 'Failed to schedule task.',
        from: process.env.TWILIO_WHATSAPP_NUMBER,
        to: from,
      });
    }
  } else {
    await twilioClient.messages.create({
      body: 'Invalid format. Use: Schedule [task] on YYYY-MM-DD at HH:MM - [description]',
      from: process.env.TWILIO_WHATSAPP_NUMBER,
      to: from,
    });
  }

  res.sendStatus(200);
});

app.listen(3000, () => console.log('Server running on port 3000'));