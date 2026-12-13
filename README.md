# Nexluit Services — MERN Website

The website of Nexluit Services, a technology company that builds AI-powered custom software and handles business registration and compliance. It has one Software page (ready-made platforms, AI and custom builds), **129 service pages** in 8 categories, a software-only homepage, a mega menu, global search, lead and consultation forms, a blog, FAQs, and an admin panel to manage everything.

- **Frontend:** React 18 + Vite, JavaScript, React Router, Axios, Lucide icons, plain CSS (design tokens in `client/src/styles/tokens.css`)
- **Backend:** Node.js + Express REST API
- **Database:** MongoDB Atlas + Mongoose
- **Auth:** JWT in an HTTP-only cookie, bcrypt password hashing

---

## 1. What you need installed

| Tool | Version | Check with |
| --- | --- | --- |
| Node.js | 22.12 or newer | `node -v` |
| npm | comes with Node | `npm -v` |
| VS Code | any recent version | — |
| A MongoDB Atlas account | free tier is fine | https://www.mongodb.com/atlas |

---

## 2. Run it in VS Code (step by step)

### Step 1 — Open the project
Unzip the folder, then in VS Code: **File → Open Folder… → `nexluit`**.
Open a terminal: **Terminal → New Terminal**.

### Step 2 — Install packages (once)
```bash
npm run install-all
```
This installs packages for the root, `server/` and `client/`.

### Step 3 — Create a MongoDB Atlas database
1. Create a free cluster in MongoDB Atlas.
2. **Database Access** → add a database user (username + password).
3. **Network Access** → add your IP address (for local testing you may use `0.0.0.0/0`, but restrict it in production).
4. **Connect → Drivers** → copy the connection string. It looks like:
   `mongodb+srv://USER:PASSWORD@cluster0.xxxxx.mongodb.net/nexluit?retryWrites=true&w=majority`
   (Put `nexluit` after `.net/` — that is the database name.)

### Step 4 — Create the server `.env` file
Copy `server/.env.example` to a new file named `server/.env` and fill in:
```env
MONGODB_URI=your-atlas-connection-string
JWT_SECRET=a-long-random-string
ADMIN_EMAIL=you@yourdomain.com
ADMIN_PASSWORD=AStrongPassword123
```
Generate a JWT secret with:
```bash
node -e "console.log(require('crypto').randomBytes(48).toString('hex'))"
```
The client needs no `.env` for local development (Vite forwards `/api` to the server).

### Step 5 — Load the service catalogue and create your admin
```bash
npm run seed
npm run create-admin
```
`seed` loads all 8 categories, 129 services (with full page content), FAQs and 2 starter articles. Run it only on an empty database: it replaces services edited in the admin panel. To add new catalogue services later, use `npm run seed:services`, which never changes existing ones.
You can re-run `seed` any time; it replaces categories/services/FAQs but **never touches enquiries, subscribers or admins**.

### Step 6 — Start the website
```bash
npm run dev
```
- Website: http://localhost:5173
- API: http://localhost:5000/api/health
- Admin panel: http://localhost:5173/admin/login (use ADMIN_EMAIL / ADMIN_PASSWORD, then change the password in **Settings**)

Stop with `Ctrl + C`.

---

## 3. After the first run — please do these

1. **Admin → Settings:** add your verified phone, email, WhatsApp and office addresses. Until then they stay hidden.
2. **Service content review:** every service page has detailed draft content, but **fees and timelines are hidden** (government fees and timelines change). Have a CA/CS review each service in **Admin → Services**, add verified fees/timelines if you want them shown, and tick **Content reviewed**. The dashboard shows how many are waiting.
3. **Brand details:** phone, email, WhatsApp and address are set. Change them, or add social links, in **Admin > Settings**, and in `BRAND` in `client/src/utils/siteContent.js` so they are also in the pre-built pages. Blank details stay hidden.
4. **Legal pages:** `client/src/pages/Legal.jsx` contains template text. Have a lawyer review the Privacy Policy, Terms, Refund Policy and Disclaimer.
5. **Testimonials:** add only real testimonials with client consent. The homepage section stays hidden until one is published.

---

## 4. Project structure

```
nexluit/
├── package.json              # root scripts: install-all, seed, create-admin, dev
├── server/                   # Node + Express API
│   ├── app.js                # middleware (helmet, cors, rate limit, json, cookies) + routes
│   ├── server.js             # connects to MongoDB and starts the server
│   ├── config/               # env.js, db.js, cors.js, pillars.js (4 menu groups)
│   ├── models/               # Admin, ServiceCategory, Service, FAQ, Enquiry, NewsletterSubscriber, Blog, Testimonial, WebsiteSetting
│   ├── controllers/          # request handlers, one file per resource
│   ├── routes/index.js       # every API route in one place (public vs admin is visible at a glance)
│   ├── middleware/           # auth (JWT cookie), validate (Zod), rate limiters, error handler, input sanitizer
│   ├── validators/           # Zod schemas for every request body
│   ├── services/             # email alerts, service search
│   ├── utils/                # ApiError, asyncHandler, pagination, slugify, sanitize
│   ├── seed/                 # seed.js, createAdmin.js, data/ (categories, services, content templates, FAQs, blogs)
│   └── uploads/              # images uploaded from admin (development only)
└── client/                   # React + Vite
    ├── index.html
    ├── vite.config.js        # dev proxy /api -> localhost:5000
    └── src/
        ├── main.jsx, App.jsx # app entry + routes
        ├── api/              # axios.js (single instance) + index.js (all API calls)
        ├── context/          # SiteContext (menu + settings), AuthContext (admin session)
        ├── hooks/            # useFetch, useForm, useDebounce, useLockBodyScroll
        ├── components/
        │   ├── layout/       # Header, MegaMenu, MobileMenu, SearchModal, Footer, MobileStickyCTA, Breadcrumbs
        │   ├── home/         # Hero + all homepage sections
        │   ├── service/      # service page blocks + table of contents
        │   ├── forms/        # Lead, Consultation, Contact, Newsletter forms
        │   ├── shared/       # Seo, ServiceCard, CategoryCard, BlogCard, FAQSection, CTABanner
        │   └── ui/           # Accordion, Modal, Field, States (loading/empty/error), Pagination
        ├── pages/            # Home, AllServices, Category, Service, About, Contact, TalkToExpert, FaqPage, BlogList, BlogPost, Legal, NotFound
        ├── admin/            # admin pages (lazy-loaded) + AdminUI helpers
        ├── layouts/          # PublicLayout, AdminLayout
        ├── utils/            # icons, schema (JSON-LD), format, siteContent (homepage copy)
        └── styles/           # tokens, base, components, layout, home, service, admin
```

---

## 5. Main URLs

| Public | Admin |
| --- | --- |
| `/` Home | `/admin/login` |
| `/services` all services (filter by area) | `/admin/dashboard` |
| `/services/:category` e.g. `/services/gst-income-tax` | `/admin/services`, `/admin/services/:id/edit` |
| `/services/:category/:service` e.g. `/services/business-registration/private-limited-company-registration` | `/admin/categories` |
| `/talk-to-an-expert`, `/contact`, `/about`, `/faq` | `/admin/leads`, `/admin/consultations`, `/admin/contacts` |
| `/blog`, `/blog/:slug` | `/admin/blogs`, `/admin/faqs`, `/admin/testimonials`, `/admin/newsletter` |
| `/privacy-policy`, `/terms`, `/refund-policy`, `/disclaimer` | `/admin/settings` |

## 6. API overview

All responses use `{ success: true, data, meta? }` or `{ success: false, message, errors? }`.

| Method | Path | Access |
| --- | --- | --- |
| POST | `/api/auth/login` · `/api/auth/logout` · `/api/auth/change-password` | public (rate-limited) / admin |
| GET | `/api/auth/me` | admin |
| GET | `/api/navigation` | public (mega menu) |
| GET | `/api/categories` · `/api/categories/:slug` | public |
| GET | `/api/services?category=&pillar=&popular=&page=&limit=` | public |
| GET | `/api/services/search?q=gst` | public |
| GET | `/api/services/:slug` | public (page + related + FAQs) |
| POST/PUT/PATCH/DELETE | `/api/services…`, `/api/categories…`, `/api/faqs…`, `/api/blogs…`, `/api/testimonials…` | admin |
| POST | `/api/leads` · `/api/contact` · `/api/consultations` · `/api/newsletter/subscribe` | public (rate-limited, validated) |
| GET/PATCH/DELETE | `/api/enquiries…` (+ `/export` CSV) | admin |
| GET | `/api/admin/dashboard` | admin |
| GET | `/sitemap.xml` | public (generated from published content) |

Leads, contact messages and consultations are stored in one `Enquiry` collection with a `type` field, and each has its own admin page.

---

## 7. Security built in

- Passwords hashed with bcrypt (cost 12). No public sign-up route; admins are created with `npm run create-admin`.
- JWT stored in an **HTTP-only** cookie (`secure` in production). Never in localStorage.
- Tokens issued before a password change stop working.
- `helmet` security headers, CORS restricted to `CLIENT_URL` (never `*`), rate limits on login, forms and search.
- Every request body validated with **Zod** on the server; MongoDB operator injection stripped; blog/service HTML sanitized.
- Honeypot field on public forms; JSON-only requests on state-changing routes.
- Stack traces hidden in production.
- Roles: `superadmin` (everything) and `editor` (cannot delete or change site settings).

---

## 8. Deployment

The website and the API deploy together as **one Vercel project** (`vercel.json` and `api/index.js`), with the database on **MongoDB Atlas**.

1. Push the project to GitHub, then Vercel > New Project > choose the repo. Keep the **root directory** as the repository root.
2. Add the environment variables from `server/.env.example`. At minimum: `NODE_ENV=production`, `MONGODB_URI`, `JWT_SECRET`, `CLIENT_URL=https://yourdomain.com,https://www.yourdomain.com` and `SITE_URL=https://yourdomain.com`, plus SMTP values for email alerts (for Gmail, `SMTP_PASS` is an App Password).
3. Add `VITE_SITE_URL=https://yourdomain.com`. The build needs it to write canonical links and share images.
4. For image uploads, open **Storage > Create > Blob**, choose **Public** access and connect the store to the project. Vercel adds its settings for you. Without it the site works, but admin image uploads show an error.
5. In MongoDB Atlas > **Network Access**, allow `0.0.0.0/0`. Vercel has no fixed IP address, so use a strong database password.
6. Add your domain in Vercel and redeploy. Check that `https://yourdomain.com/api/health` shows `"status":"ok"`.

### SEO
- `npm run build` runs `client/scripts/prerender.js`, which writes a ready HTML page for the main pages, categories, services and software products. Search engines can read them without running JavaScript. The text comes from `server/seed/data`; live edits made in the admin panel appear once the page loads.
- Page titles and descriptions for fixed pages are in `PAGES` in `client/src/utils/siteContent.js`.
- `/sitemap.xml` and `/robots.txt` are produced by the API. After going live, submit the sitemap in Google Search Console.

---

## 9. Selling software on subscription

Visitors pick a software product (MLM, Solar Vendor Management, Multivendor E-commerce, E-learning), choose **Basic / Advanced / Pro**, pay **monthly or yearly**, and the plan renews automatically through **Razorpay Subscriptions** (UPI AutoPay, cards, e-mandate). A one-time setup fee is charged with the first payment.

- Pages: homepage section `#software`, `/software`, `/software/:slug`, `/software/:slug/subscribe`, `/software/order/:reference`
- Admin: **Software sales > Subscriptions** (orders, setup status, notes, sync, cancel, CSV) and **Software & pricing** (products, plans, prices, features, comparison table, FAQs)

**Go-live checklist**

1. Load the starter catalogue once: `npm run seed:software` (never overwrites products that already exist). Then review every price and feature in Admin > Software & pricing — the starter content is a template.
2. Without Razorpay keys the site still takes orders: they are saved as *Requested*, you get an email, and you send the customer a payment link, then set the order to *Active* in the admin.
3. To charge online, add to the server environment (Vercel > Settings > Environment Variables):
   - `RAZORPAY_KEY_ID`, `RAZORPAY_KEY_SECRET` (test keys first, then live keys). Subscriptions must be enabled on your Razorpay account.
   - `RAZORPAY_WEBHOOK_SECRET`: Razorpay > Webhooks > add `https://<your-domain>/api/payments/webhook/razorpay` with the `subscription.*` events (authenticated, activated, charged, pending, halted, cancelled, completed, paused, resumed).
   - `BILLING_GST_PERCENT=18` **only** if the business is GST-registered (default 0).
4. Do one test purchase with Razorpay test keys, confirm the order shows *Active* in the admin, then switch to live keys.

Prices are always calculated on the server from the database; the browser never sends amounts. Changing a price affects new subscriptions only.

## 10. Visitor statistics

**Admin > Visitors** shows visitors, visits, page views, traffic sources, cities, countries, pages and devices. Page views are recorded by the site itself (`POST /api/visits`, collection `visits`) with a random browser ID, never an IP address, and are deleted after 12 months. Life time totals are kept as plain monthly counts (collection `visitmonths`), refreshed whenever the dashboard or Visitors page is opened. Open either page at least once a year so every month is saved before its page views expire. Someone who returns after more than 12 months away is counted as a new visitor, because their old ID is gone. City and country come from Vercel, so they are empty in local development. Bots, admin pages, browsers that have opened the admin panel, and browsers sending Do Not Track / Global Privacy Control are not counted.

Tag links you share so their source is recognised: `/?utm_source=whatsapp&utm_campaign=diwali-offer`.

## 11. Common problems

| Problem | Fix |
| --- | --- |
| `Missing required environment variables` | Create `server/.env` from `.env.example`. |
| Admin login says "Invalid email or password" | Run `npm run reset-admin --prefix server`. If the password contains `#`, put it in double quotes in `server/.env`. |
| `JWT_SECRET is too short or still the example value` | Generate a new one (Step 4). The live site will not start without it. |
| `MongoServerError: bad auth` | Check the username/password in `MONGODB_URI` (URL-encode special characters such as `@`). |
| `querySrv ENOTFOUND` / timeout | Add your IP in Atlas **Network Access**. |
| Image upload says storage is not connected | Vercel > Storage: connect a **Public** Blob store to the project, then redeploy. |
| Website loads but menus are empty | The API isn't running or the database isn't seeded: run `npm run seed`, then `npm run dev`. |
| Admin login works then logs out | In production, make sure `CLIENT_URL` exactly matches the site URL and both use HTTPS. |
| Port 5000 already in use (macOS AirPlay) | Set `PORT=5050` in `server/.env` and change the proxy target in `client/vite.config.js`. |
