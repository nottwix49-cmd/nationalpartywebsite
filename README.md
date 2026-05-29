# National Party Westbridge — website package

A static website for **National Party Westbridge**: public pages, policy statements, events, and a **staff area** (dashboard, announcements editor, events editor, and account management).

## What is included

| Area | Purpose |
|------|---------|
| `index.html` | Public homepage |
| `login.html` | Staff sign-in |
| `admin.html` | Staff dashboard |
| `announcements.html` | Publish official announcements |
| `events.html` | Manage events shown on the homepage |
| `users.html` | Create accounts and set permissions (administrators) |
| `styles.css` | All styling |
| `images/` | Logo and banner assets |
| `auth.js` | Sign-in and permissions (browser storage in this build) |
| `npw-config.js` | Set `NPW_API_BASE` to your backend URL, or leave empty for offline mode |
| `api.js` | HTTP client (`fetch`) used when `NPW_API_BASE` is set |
| `API.md` | **Expected REST endpoints** when you connect a server |
| `SETUP.md` | **Domain, server, HTTPS, and deployment** |
| `CLIENT_HANDOFF.md` | **Checklist for your team before and after launch** |

## Viewing locally

Open `index.html` in a browser, or serve the folder so all paths work the same as on the web:

```bash
cd national-party-westbridge
python3 -m http.server 8080
```

Then visit `http://localhost:8080/`.

## Connecting an API

1. Edit **`npw-config.js`** and set `window.NPW_API_BASE` to your API origin (example: `https://api.yourdomain.com`), with **no trailing slash**.  
2. Implement the routes described in **`API.md`** (or adapt the front end to your routes).  
3. With `NPW_API_BASE` left **empty**, the site keeps using **localStorage** only (no server required).

## Next steps

1. Read **`CLIENT_HANDOFF.md`** for launch checklist and security notes.  
2. Read **`SETUP.md`** for **domain** and **hosting**. Use **`API.md`** when wiring a **backend**.

## Support

Technical questions about deployment and APIs are covered in **`SETUP.md`**. Content updates (text, images, Discord link) are edited in the HTML files or through the staff dashboard where applicable.
