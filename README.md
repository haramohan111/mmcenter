# MM Diagnostic Center (Next.js)

    npm install
    npm run dev      # http://localhost:3000

| Route | Page |
|---|---|
| / | Public website |
| /admin | Admin login (no authentication yet) |
| /dashboard | Dashboard |
| /dashboard/patients, /add-patient, /upload-report, /reports | Admin pages |

Edit `lib/site.ts` for the domain, Facebook page and Google rating.

**Do not use real patient data or deploy /admin and /dashboard publicly:** there is no authentication,
database or file storage yet. Demo data lives in memory and resets on refresh.
