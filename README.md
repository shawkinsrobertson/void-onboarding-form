# Void Onboarding Form

A guided onboarding experience that imagines the beginning of a new life and emails you the details.


![Welcome screen](screenshots/welcome.png)

![Review screen with map](screenshots/review.png)

## Features

- Multi-step form for a name, birth date, birth time and place, and parent or guardian names.
- Surprise option for a random birth place and time, plus generated parent names.
- Interactive map of the selected country, included with the details in an email.

## Tech stack

React, TypeScript, React Router, CSS, Tailwind CSS, Leaflet, `dom-to-image-more`, React Email, and Resend.

## Run locally

Create a `.env` file in this project directory with the API credentials:

```env
NAME_PARSER_API_KEY=your_name_parser_api_key
RESEND_API_KEY=your_resend_api_key
RESEND_FROM_EMAIL=your_verified_sender
```

Then install dependencies and start the development server:

```bash
npm install
npm run dev
```

## Notes

Name generation, map lookup, and email delivery depend on external services. Email appearance can vary by email client. Keep API credentials in environment variables and do not commit `.env`.
