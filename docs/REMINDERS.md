# Reminder emails

The site can email people about flashcards that are waiting and their next lesson. It checks once a day. The wording is fixed and filled in from each person's saved progress, so there's no AI in it.

They're off until you do the steps below. You need [hosting](HOSTING.md) and [accounts](BACKEND.md) first.

## When someone gets one

- **Flashcards**: a learned lesson's flashcards come back 1, 3 and 6 days later, then as often as the person chose in Settings (every 2 weeks, month or 3 months, or never). The email lists every topic that's waiting, with the next lesson below.
- **Next lesson alone**: when no flashcards are waiting, after three days without an email or a visit.

There are at most three in any seven days and never two days in a row. Someone who has been away for two weeks gets one a week. Dates follow each person's own time zone.

## Turn them on, with a free Gmail address

People see the address the emails come from. A separate Gmail account for the site is safer than your own, because an app password gives access to the whole mailbox.

1. **Get an app password.** Turn on 2-Step Verification for that Google account, then create one at [myaccount.google.com/apppasswords](https://myaccount.google.com/apppasswords). School and work accounts often don't allow this.
2. **Add these in Vercel**, under your project's environment variables, for Production:

| Name | Value |
| --- | --- |
| `MAIL_USER` | The Gmail address |
| `MAIL_PASSWORD` | The 16-letter app password |
| `SUPABASE_URL` | Your project URL |
| `SUPABASE_SECRET_KEY` | The secret key (`sb_secret_…`) from Settings > API Keys in Supabase |
| `CRON_SECRET` | A long random text, at least 16 letters and numbers |

3. **Show the switch.** In `js/config.js`, set `reminders: true`, then deploy again. New values only count after a deploy.

The app password, the secret key and `CRON_SECRET` belong only in Vercel, never in this repository or a chat. If you change the Google account's password, create a new app password.

Gmail allows about [500 emails a day](https://support.google.com/mail/answer/22839), so the site stops at 400. Set `MAIL_LIMIT` in Vercel to change that. On a day with more people than that, a random part of them get no email. The first ones may land in spam, so ask people to mark them as "not spam".

## Check that it works

In Vercel, open the project's cron jobs and run `/api/reminders` by hand. The log shows a line for each email that failed. The answer counts emails sent, people with nothing to send today, and failures.

The schedule is in `vercel.json`, in UTC. `0 12 * * *` is between 7 and 8 in the morning in New York in winter, and an hour later in summer. Vercel's free plan allows one run a day, at any minute within that hour.

## Turning them off

Each person can use the switch in Settings or the link at the bottom of every email. To stop them for everyone, remove `MAIL_PASSWORD` in Vercel and deploy again.

## With your own domain later

Any mail service that takes SMTP on port 465 works. Set `MAIL_HOST`, `MAIL_LOGIN` and `MAIL_PASSWORD` to what the service gives you, `MAIL_USER` to your address, and `MAIL_FROM` to something like `Dendrite <hello@your-domain.com>`.

## The code

`api/reminders.mjs` runs once a day and sends. `api/_reminder.mjs` picks what to say and writes the email.
