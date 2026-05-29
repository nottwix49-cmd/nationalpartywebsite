# REST API contract (reference)

The front end uses **`npw-config.js`** to set `window.NPW_API_BASE` (no trailing slash). When it is **empty**, all data stays in **localStorage** (current default).

When `NPW_API_BASE` points to your server, the site expects the following. Adjust paths on your server to match, or change `api.js` / `auth.js` to fit your API.

**Conventions**

- JSON bodies use `Content-Type: application/json`.
- **Bearer auth:** after login, the client stores a JWT (or similar) and sends `Authorization: Bearer <token>` on subsequent requests. Alternatively, use **HTTP-only cookies** and omit the bearer header (the client still calls the same routes; ensure `credentials: "include"` — already set in `api.js`).
- Errors: respond with `4xx`/`5xx` and optionally JSON `{ "error": "message" }`.

---

## Auth

### `POST /api/auth/login`

**Body:** `{ "email": string, "password": string, "remember": boolean }`

**Response:** `{ "user": { "id": string, "email": string, "permissions": string[] }, "token": string }`  

`token` is optional if you rely on cookies only.

### `POST /api/auth/logout`

**Body:** `{}` or empty. Invalidates session / cookie. Client clears local token after calling.

---

## Users (staff)

Requires a signed-in user with `manage_users` or `admin` permission (same permission IDs as in `auth.js`).

### `GET /api/users`

**Response:** `[{ "id", "email", "permissions" }, ...]` or `{ "users": [ ... ] }`

### `POST /api/users`

**Body:** `{ "email", "password", "permissions": string[] }`

### `PATCH /api/users/:id`

**Body:** `{ "permissions": string[] }`

### `DELETE /api/users/:id`

---

## Events (public + staff)

### `GET /api/events/published`

**Response:** `{ "events": [ { "id", "title", "meta", "desc" }, ... ] }` or a raw array.

Used by the **homepage** (no auth). Should return the same shape the editor saves.

### `PUT /api/events/published`

**Body:** `{ "events": [ ... ] }`  

**Auth:** staff with publish permission. Replaces the published list.

---

## Announcements

### `GET /api/announcements/published`

**Response:** `{ "title", "html", "publishedAt" }` or `null` / empty when nothing is published.

### `PUT /api/announcements/publish`

**Body:** `{ "title", "html", "publishedAt" }`  

**Auth:** staff with publish permission.

---

## CORS

If the API is on another origin, your server must allow the site origin and `credentials: true` if you use cookies.
