# Deployment, Domain & Contact Form Configuration Guide

This guide walks through deploying the **Yukti Intelligence** website to production, connecting `https://yuktiintelligence.in`, and activating the `/api/contact` enquiry form.

---

## 1. Contact Form Configuration (`/api/contact`)

The enquiry form (`src/components/ContactForm.tsx`) submits validated JSON to the Next.js Route Handler at `src/app/api/contact/route.ts`.

Configure **one** of the following delivery options in `.env.local` (for local testing) and in your hosting platform's Environment Variables (for production):

### Option A: Formspree (Fastest Setup — No Mail Server Needed)
1. Create a free account at [https://formspree.io](https://formspree.io) and create a new form.
2. Copy your endpoint URL (e.g., `https://formspree.io/f/xabcdefg`).
3. Set the environment variable:
   ```env
   FORMSPREE_ENDPOINT=https://formspree.io/f/your_form_id
   ```
4. Enquiries from `/contact` will be validated server-side and forwarded to Formspree with the sender's email set as `Reply-To`.

### Option B: Resend (Direct Branded Email Delivery)
1. Create an account at [https://resend.com](https://resend.com) and verify your domain `yuktiintelligence.in` (adds DKIM/SPF DNS records).
2. Create an API key and set:
   ```env
   RESEND_API_KEY=re_xxxxxxxxxxxxxxxxxxxxxxxxxxxxx
   CONTACT_FROM_EMAIL=Yukti Intelligence <no-reply@yuktiintelligence.in>
   CONTACT_TO_EMAIL=hello@yuktiintelligence.in
   ```

### Option C: Custom Webhook (n8n, Make, Zapier, Slack, or Internal CRM)
Set:
```env
CONTACT_WEBHOOK_URL=https://your-automation-endpoint.example.com/enquiries
```

### Local Development Testing
When running `npm run dev` with `CONTACT_DEV_MODE=true` (the default in `.env.example`) and no external provider configured, valid submissions are logged to your terminal console so you can test validation and UI states immediately. In production (`NODE_ENV=production`), the API intentionally returns HTTP `503` with a clear configuration message until one of Options A, B, or C is set.

---

## 2. Deploying to Vercel (Recommended)

1. Push the `yukti-intelligence` directory to a GitHub, GitLab, or Bitbucket repository.
2. Log in to [https://vercel.com](https://vercel.com), click **Add New → Project**, and import the repository.
3. Keep the default **Next.js** framework preset (`npm run build`).
4. Under **Environment Variables**, add:
   - `NEXT_PUBLIC_SITE_URL=https://yuktiintelligence.in`
   - Your chosen contact provider variable(s) from Section 1 (`FORMSPREE_ENDPOINT`, or `RESEND_API_KEY` + `CONTACT_TO_EMAIL` + `CONTACT_FROM_EMAIL`, or `CONTACT_WEBHOOK_URL`).
5. Click **Deploy**. Vercel will build and serve all pages, API routes, `sitemap.xml`, and `robots.txt` automatically.

---

## 3. Connecting Your Custom Domain (`yuktiintelligence.in`)

1. In your Vercel project, go to **Settings → Domains** and add:
   - `yuktiintelligence.in` (primary)
   - `www.yuktiintelligence.in` (redirect to `yuktiintelligence.in`)
2. In your domain registrar's DNS panel (e.g., GoDaddy, Namecheap, Cloudflare, Hostinger, BigRock):
   - Add an **A record** for `@` pointing to `76.76.21.21` (or the exact IP shown in Vercel's Domains panel).
   - Add a **CNAME record** for `www` pointing to `cname.vercel-dns.com` (or the exact CNAME target shown by Vercel).
3. Wait for DNS propagation (usually 5–30 minutes). Vercel automatically provisions and renews the HTTPS SSL certificate.

---

## 4. Configuring `hello@yuktiintelligence.in` Mailbox

Until you configure a mailbox provider, `hello@yuktiintelligence.in` is displayed on the site as a clearly labelled placeholder. To activate it:
1. Choose a business email provider (e.g., **Google Workspace**, **Zoho Mail**, or **Microsoft 365**).
2. Add the provider's **MX**, **SPF (TXT)**, **DKIM**, and **DMARC** records in your domain's DNS settings.
3. Once active, remove the placeholder helper text in `src/components/Footer.tsx` and `src/app/contact/page.tsx` and optionally wrap the address in a `mailto:hello@yuktiintelligence.in` link.

---

## 5. Post-Launch SEO Checklist

1. Verify `https://yuktiintelligence.in/robots.txt` and `https://yuktiintelligence.in/sitemap.xml` return HTTP 200.
2. Register `https://yuktiintelligence.in` in **Google Search Console** and submit `/sitemap.xml`.
3. Test the `/contact` form end-to-end in production and confirm enquiries arrive at your chosen inbox or provider.
